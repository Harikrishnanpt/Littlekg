import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDbConnection } from '../../../../lib/db';
import { sign } from '../../../../lib/auth';
import { sendWelcomeEmail, sendAdminNotification } from '../../../../lib/mail';

export async function POST(request) {
  try {
    const { name, email, password, child_name, child_age, child_gender, phone } = await request.json();

    if (!name || !email || !password || !child_name || !child_age || !child_gender || !phone) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const db = await getDbConnection();
    
    // Check if user exists
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role, child_name, child_age, child_gender, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, email, hashedPassword, 'student', child_name, child_age, child_gender, phone]
    );

    const userId = result.insertId;
    
    // Trigger Emails (Asynchronously)
    const userDetails = { name, email, phone, child_name, child_age, child_gender };
    sendWelcomeEmail(email, name).catch(console.error);
    sendAdminNotification(userDetails).catch(console.error);
    const token = await sign({ id: userId, email, role: 'student' });

    const response = NextResponse.json({ 
        message: 'User created successfully',
        user: { 
            id: userId, 
            name, 
            email, 
            role: 'student',
            is_paid: 0,
            child_name,
            child_age,
            child_gender,
            phone,
            profile_image: null,
            subscription_expiry: null
        }
    });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
