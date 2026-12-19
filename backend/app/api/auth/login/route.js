import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getDbConnection } from '../../../../lib/db';
import { sign } from '../../../../lib/auth';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const db = await getDbConnection();
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const user = rows[0];

    // Check if system generated password has expired (used once already)
    if (user.must_change_password && user.temp_password_used) {
        return NextResponse.json({ 
            error: 'System generated password expired. Please contact help desk.',
            code: 'TEMP_PASS_EXPIRED'
        }, { status: 403 });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Handle first time successful login with temp password
    if (user.must_change_password && !user.temp_password_used) {
        await db.execute('UPDATE users SET temp_password_used = 1 WHERE id = ?', [user.id]);
    }

    // Check for membership expiry
    if (user.is_paid && user.subscription_expiry) {
        const now = new Date();
        const expiry = new Date(user.subscription_expiry);
        if (now > expiry) {
            user.is_paid = 0; // Treat as unpaid in the session
        }
    }

    const token = await sign({ id: user.id, email: user.email, role: user.role });

    const response = NextResponse.json({ 
        message: 'Login successful',
        user: { 
            id: user.id, 
            name: user.name, 
            email: user.email, 
            role: user.role,
            is_paid: user.is_paid,
            subscription_expiry: user.subscription_expiry,
            child_name: user.child_name,
            child_age: user.child_age,
            child_gender: user.child_gender,
            profile_image: user.profile_image,
            phone: user.phone
        },
        mustChangePassword: !!user.must_change_password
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
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
