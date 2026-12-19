import { NextResponse } from 'next/server';
import { verify } from '../../../../../lib/auth';
import { getDbConnection } from '../../../../../lib/db';

export async function POST(request) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { userId, action } = await request.json();
    if (!userId || !action) {
      return NextResponse.json({ error: 'Missing userId or action' }, { status: 400 });
    }

    const db = await getDbConnection();

    if (action === 'grant') {
      // Grant Full Access (is_paid = 1, expiry in 2099)
      await db.execute(
        'UPDATE users SET is_paid = 1, subscription_expiry = "2099-12-31 23:59:59" WHERE id = ?',
        [userId]
      );
    } else if (action === 'revoke') {
      // Revoke Access
      await db.execute(
        'UPDATE users SET is_paid = 0, subscription_expiry = NULL WHERE id = ?',
        [userId]
      );
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: `Access ${action}ed successfully.` });
  } catch (error) {
    console.error('Admin toggle access error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
