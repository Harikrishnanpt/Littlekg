import { NextResponse } from 'next/server';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';

export async function GET(request) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    const userId = payload.id;

    const db = await getDbConnection();

    // 1. Get completion counts per module
    const [progressStats] = await db.execute(`
      SELECT m.id, m.title, COUNT(up.id) as completed_count, 
             (SELECT COUNT(*) FROM activities a2 WHERE a2.module_id = m.id) as total_activities
      FROM modules m
      LEFT JOIN activities a ON m.id = a.module_id
      LEFT JOIN user_progress up ON a.id = up.activity_id AND up.user_id = ? AND up.status = 'completed'
      GROUP BY m.id
    `, [userId]);

    // 2. Get overall stats
    const [overallStats] = await db.execute(`
      SELECT 
        (SELECT COUNT(*) FROM user_progress WHERE user_id = ? AND status = 'completed') as total_completed,
        (SELECT COUNT(*) FROM activities) as total_available
    `, [userId]);

    return NextResponse.json({
      progress: progressStats,
      summary: overallStats[0],
      badges: [
        { id: 1, name: 'First Steps', icon: 'rocket', earned: true },
        { id: 2, name: 'Alpha Hero', icon: 'abc', earned: overallStats[0].total_completed > 5 },
        { id: 3, name: 'Math Whiz', icon: 'calculate', earned: overallStats[0].total_completed > 10 },
      ]
    });
  } catch (error) {
    console.error('Fetch progress error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    const userId = payload.id;
    const { moduleSlug, lessonId, status = 'completed' } = await request.json();

    if (!moduleSlug || !lessonId) {
      return NextResponse.json({ error: 'Module and Lesson IDs are required' }, { status: 400 });
    }

    const db = await getDbConnection();
    
    // 1. Find the activity ID based on our seeding pattern "slug:id"
    const internalId = `${moduleSlug}:${lessonId}`;
    const [activities] = await db.execute(
      'SELECT id FROM activities WHERE content_url = ?',
      [internalId]
    );

    if (activities.length === 0) {
      return NextResponse.json({ error: 'Activity not found' }, { status: 404 });
    }

    const activityId = activities[0].id;

    // 2. Insert or update progress
    await db.execute(`
      INSERT INTO user_progress (user_id, activity_id, status, updated_at)
      VALUES (?, ?, ?, CURRENT_TIMESTAMP)
      ON DUPLICATE KEY UPDATE status = VALUES(status), updated_at = CURRENT_TIMESTAMP
    `, [userId, activityId, status]);

    return NextResponse.json({ success: true, message: 'Progress saved' });
  } catch (error) {
    console.error('Save progress error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
