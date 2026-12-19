import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';
import { getDbConnection } from '../../../lib/db';

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
    try {
        const body = await req.json();
        const { user_id, plan_name, amount_paise, parent_name, parent_email, contact_number, child_name, child_age, child_gender } = body;

        // Backend Validation - Be slightly more lenient if user_id is present (pre-filled from profile)
        const errors = {};
        
        const finalParentName = parent_name || "Parent";
        const finalParentEmail = parent_email || "no-email@littlekg.land";
        const finalContactNumber = contact_number || "0000000000";

        if (finalParentName.trim().length < 2) {
            errors.parentName = "Parent's name must be at least 2 letters.";
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (finalParentEmail !== "no-email@littlekg.land" && !emailRegex.test(finalParentEmail)) {
            errors.email = "Please enter a valid email address.";
        }

        if (Object.keys(errors).length > 0) {
            return NextResponse.json({ errors }, { status: 400 });
        }

        // 1. Create order on Razorpay
        const options = {
            amount: amount_paise, // amount in smallest currency unit
            currency: "INR",
            receipt: `rcpt_${Date.now()}`
        };
        const order = await razorpay.orders.create(options);

        if (!order) {
            return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
        }

        // 2. Save order details to MySQL Database
        const db = await getDbConnection();


        const query = `
            INSERT INTO subscriptions 
            (user_id, parent_name, parent_email, contact_number, child_name, child_gender, child_age, plan_name, amount_paise, razorpay_order_id, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'created')
        `;
        const values = [user_id, finalParentName, finalParentEmail, finalContactNumber, (child_name || "Little Explorer").trim(), child_gender || "Boy", parseInt(child_age || 5, 10), plan_name, amount_paise, order.id];
        
        await db.execute(query, values);

        return NextResponse.json({ 
            order_id: order.id, 
            currency: order.currency, 
            amount: order.amount 
        });

    } catch (error) {
        console.error("Error creating order:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
