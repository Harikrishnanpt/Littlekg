import { NextResponse } from 'next/server';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';

export async function GET(request) {
  try {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = await verify(token);
    const db = await getDbConnection();
    const [rows] = await db.execute('SELECT id, name, email, role, is_paid, subscription_expiry, child_name, child_age, child_gender, profile_image, phone FROM users WHERE id = ?', [payload.id]);

    if (rows.length === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const userData = rows[0];
    
    // Check for membership expiry
    if (userData.is_paid && userData.subscription_expiry) {
        const now = new Date();
        const expiry = new Date(userData.subscription_expiry);
        if (now > expiry) {
            userData.is_paid = 0; // Treat as unpaid in the session
        }
    }

    return NextResponse.json({ user: userData });
  } catch (error) {
    console.error('Auth verification error:', error);
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }
}
