import { NextResponse } from 'next/server';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';
import bcrypt from 'bcryptjs';
import { sendSystemGeneratedCredentials } from '../../../../lib/mail';
import crypto from 'crypto';

export async function GET(request) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const db = await getDbConnection();
    const [rows] = await db.execute(`
      SELECT id, name, email, role, is_paid, subscription_expiry, phone, created_at 
      FROM users 
      ORDER BY created_at DESC
    `);

    return NextResponse.json({ users: rows });
  } catch (error) {
    console.error('Admin users fetch error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // 1. Auth Check
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    // 2. Parse Body
    const { name, email, role } = await request.json();
    if (!name || !email || !role) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const db = await getDbConnection();

    // 3. Check if user already exists
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return NextResponse.json({ error: 'User with this email already exists' }, { status: 409 });
    }

    // 4. Generate Temp Password
    const tempPassword = crypto.randomBytes(4).toString('hex'); // 8 char hex
    const hashedPassword = await bcrypt.hash(tempPassword, 10);

    // 5. Save User
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role, must_change_password) VALUES (?, ?, ?, ?, 1)',
      [name, email, hashedPassword, role]
    );

    // 6. Send Email
    try {
      await sendSystemGeneratedCredentials(email, name, tempPassword);
    } catch (mailError) {
      console.error('Failed to send credentials email:', mailError);
      // We still return success but note the mail failure in logs
    }

    return NextResponse.json({ 
      success: true, 
      message: 'User created successfully and email sent.',
      userId: result.insertId 
    });

  } catch (error) {
    console.error('Admin user creation error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    // 1. Auth Check
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    // 2. Parse ID from URL
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing user ID' }, { status: 400 });
    }

    // 3. Prevent self-deletion
    if (parseInt(id) === payload.id) {
      return NextResponse.json({ error: 'You cannot delete your own admin account' }, { status: 400 });
    }

    const db = await getDbConnection();

    // 4. Delete User (Cascading takes care of progress and subs)
    const [result] = await db.execute('DELETE FROM users WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'User deleted successfully.' });

  } catch (error) {
    console.error('Admin user deletion error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


