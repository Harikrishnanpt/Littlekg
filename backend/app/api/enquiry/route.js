import { NextResponse } from 'next/server';
import { getDbConnection } from '../../../lib/db';
import { sendEnquiryNotification } from '../../../lib/mail';

export async function POST(req) {
    try {
        const body = await req.json();
        const { childName, gender, parentName, age, parentPhone, email, message } = body;

        // Backend Validation
        const errors = {};

        if (!childName || childName.trim().length < 2) {
            errors.childName = "Child's name must be at least 2 letters.";
        } else if (!/^[a-zA-Z\s'.\-]+$/.test(childName.trim())) {
            errors.childName = "Child's name must contain only letters.";
        }
        if (!gender || !['Boy', 'Girl', 'Other'].includes(gender)) {
            errors.gender = "Please select a valid child's gender.";
        }
        if (!parentName || parentName.trim().length < 2) {
            errors.parentName = "Parent's name must be at least 2 letters.";
        } else if (!/^[a-zA-Z\s'.\-]+$/.test(parentName.trim())) {
            errors.parentName = "Parent's name must contain only letters.";
        }
        const ageNum = parseInt(age, 10);
        if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 15) {
            errors.age = "Please enter a valid age between 1 and 15.";
        }
        const phoneRegex = /^\d{10}$/;
        if (!parentPhone || !phoneRegex.test(parentPhone.replace(/\D/g, ''))) {
            errors.parentPhone = "Please enter a valid 10-digit phone number.";
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            errors.email = "Please enter a valid email address.";
        }

        if (Object.keys(errors).length > 0) {
            return NextResponse.json({ errors }, { status: 400 });
        }

        const db = await getDbConnection();

        const query = `
            INSERT INTO enquiries 
            (child_name, child_gender, parent_name, age, parent_phone, email, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;
        const values = [childName.trim(), gender, parentName.trim(), ageNum, parentPhone.replace(/\D/g, ''), email.trim(), message ? message.trim() : null];

        await db.execute(query, values);

        // Send Email Notification using centralized utility
        try {
            await sendEnquiryNotification({ childName, gender, parentName, age, parentPhone, email, message });
            console.log("Notification email sent to admin successfully.");
        } catch (mailError) {
            console.error("Failed to send notification email:", mailError);
        }

        return NextResponse.json({ success: true, message: "Enquiry submitted successfully" });

    } catch (error) {

        console.error("Error submitting enquiry:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
