import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';

export async function PUT(request) {
  try {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = await verify(token);
    const { oldPassword, newPassword } = await request.json();

    if (!oldPassword || !newPassword) {
        return NextResponse.json({ error: 'Missing password fields' }, { status: 400 });
    }

    const db = await getDbConnection();
    const [rows] = await db.execute('SELECT password FROM users WHERE id = ?', [payload.id]);

    if (rows.length === 0) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password);

    if (!isPasswordValid) {
        return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    await db.execute(
        'UPDATE users SET password = ?, must_change_password = 0, temp_password_used = 0 WHERE id = ?', 
        [hashedNewPassword, payload.id]
    );

    return NextResponse.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Password update error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
