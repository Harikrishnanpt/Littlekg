import { NextResponse } from 'next/server';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';

export async function PUT(request) {
  try {
    const token = request.cookies.get('token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = await verify(token);
    const { name, email, child_name, child_age, child_gender, profile_image, phone } = await request.json();

    const db = await getDbConnection();
    
    // Check if email is already taken by another user
    if (email) {
        const [existing] = await db.execute('SELECT id FROM users WHERE email = ? AND id != ?', [email, payload.id]);
        if (existing.length > 0) {
            return NextResponse.json({ error: 'Email already in use' }, { status: 400 });
        }
    }

    const query = `
      UPDATE users 
      SET name = ?, email = ?, child_name = ?, child_age = ?, child_gender = ?, profile_image = ?, phone = ?
      WHERE id = ?
    `;
    
    await db.execute(query, [name, email, child_name, child_age, child_gender, profile_image, phone, payload.id]);

    return NextResponse.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
