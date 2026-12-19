import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getDbConnection } from '../../../lib/db';
import { sendInvoiceEmail } from '../../../lib/mail';

export async function POST(req) {
    try {
        const body = await req.json();
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

        const secret = process.env.RAZORPAY_KEY_SECRET;
        if (!secret) throw new Error('RAZORPAY_KEY_SECRET is required');

        // 1. Compute HMAC SHA256 signature
        const generated_signature = crypto
            .createHmac('sha256', secret)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex');

        const isSignatureValid = generated_signature === razorpay_signature;

        const db = await getDbConnection();

        if (isSignatureValid) {
            // 2. Update database to successful
            const query = `
                UPDATE subscriptions 
                SET status = 'successful', razorpay_payment_id = ?, razorpay_signature = ?
                WHERE razorpay_order_id = ?
            `;
            await db.execute(query, [razorpay_payment_id, razorpay_signature, razorpay_order_id]);
            
            // 3. Mark user as paid & set expiry (30 days)
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + 30);
            const formattedExpiry = expiryDate.toISOString().slice(0, 19).replace('T', ' ');

            const updateUserQuery = `
                UPDATE users u
                JOIN subscriptions s ON u.id = s.user_id
                SET u.is_paid = 1, u.subscription_expiry = ?
                WHERE s.razorpay_order_id = ?
            `;
            await db.execute(updateUserQuery, [formattedExpiry, razorpay_order_id]);

            // 4. Generate & Save Invoice
            try {
                // Fetch details for invoice
                const [subRows] = await db.execute(`
                    SELECT s.id as subscription_id, s.amount_paise, s.plan_name, u.name, u.email, u.phone 
                    FROM subscriptions s
                    JOIN users u ON s.user_id = u.id
                    WHERE s.razorpay_order_id = ?
                `, [razorpay_order_id]);

                if (subRows.length > 0) {
                    const sub = subRows[0];
                    const invoiceNo = `LKG-INV-${Date.now().toString().slice(-6)}`;
                    const amount = sub.amount_paise / 100;

                    // Update subscription with expiry
                    await db.execute(`UPDATE subscriptions SET status = 'successful', expiry_date = ? WHERE id = ?`, [formattedExpiry, sub.subscription_id]);

                    await db.execute(`
                        INSERT INTO invoices (subscription_id, invoice_no, amount, payment_id, user_email)
                        VALUES (?, ?, ?, ?, ?)
                    `, [sub.subscription_id, invoiceNo, amount, razorpay_payment_id, sub.email]);

                    // Send Invoice Email
                    sendInvoiceEmail(
                        { name: sub.name, email: sub.email, phone: sub.phone },
                        { invoice_no: invoiceNo, amount, payment_id: razorpay_payment_id, expiry_date: formattedExpiry }
                    ).catch(err => console.error('Delayed Invoice Email Error:', err));
                }
            } catch (invError) {
                console.error("Invoice Generation Error:", invError);
                // We don't fail the whole request if invoice fails, but log it
            }

            return NextResponse.json({ success: true, message: "Payment verified securely" });
        } else {
            // 2b. Signature validation failed
            const query = `
                UPDATE subscriptions 
                SET status = 'failed', razorpay_payment_id = ?, razorpay_signature = ?
                WHERE razorpay_order_id = ?
            `;
            await db.execute(query, [razorpay_payment_id, razorpay_signature, razorpay_order_id]);

            return NextResponse.json({ success: false, message: "Signature verification failed" }, { status: 400 });
        }

    } catch (error) {
        console.error("Error verifying payment:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
