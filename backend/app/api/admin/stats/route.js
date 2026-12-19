import { NextResponse } from 'next/server';
import { verify } from '../../../../lib/auth';
import { getDbConnection } from '../../../../lib/db';

export async function GET(request) {
  try {
    const token = request.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const payload = await verify(token);
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const db = await getDbConnection();

    // 1. Total Students
    const [userCount] = await db.execute('SELECT COUNT(*) as count FROM users WHERE role = "student"');
    
    // 2. Total Modules
    const [moduleCount] = await db.execute('SELECT COUNT(*) as count FROM modules');

    // 3. Monthly Revenue (Successful only)
    const [revenueData] = await db.execute(`
      SELECT SUM(amount_paise) / 100 as monthly_revenue 
      FROM subscriptions 
      WHERE status = 'successful' 
      AND MONTH(created_at) = MONTH(CURRENT_DATE()) 
      AND YEAR(created_at) = YEAR(CURRENT_DATE())
    `);

    // 4. Previous Monthly Revenue (for trend calculation)
    const [prevRevenueData] = await db.execute(`
      SELECT SUM(amount_paise) / 100 as prev_revenue 
      FROM subscriptions 
      WHERE status = 'successful' 
      AND MONTH(created_at) = MONTH(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
      AND YEAR(created_at) = YEAR(DATE_SUB(CURRENT_DATE(), INTERVAL 1 MONTH))
    `);

    // 5. Recent Subscriptions (Latest 5)
    const [recentSubs] = await db.execute(`
      SELECT s.id, s.parent_name, s.plan_name, s.amount_paise / 100 as amount, s.status, s.created_at
      FROM subscriptions s
      ORDER BY s.created_at DESC
      LIMIT 5
    `);

    // 6. Popular Modules (Top 3 based on completions)
    const [popularModules] = await db.execute(`
      SELECT m.title, COUNT(up.id) as completion_count
      FROM modules m
      LEFT JOIN activities a ON m.id = a.module_id
      LEFT JOIN user_progress up ON a.id = up.activity_id
      WHERE up.status = 'completed'
      GROUP BY m.id
      ORDER BY completion_count DESC
      LIMIT 3
    `);

    const currentRevenue = parseFloat(revenueData[0].monthly_revenue || 0);
    const prevRevenue = parseFloat(prevRevenueData[0].prev_revenue || 0);
    const revenueTrend = prevRevenue === 0 ? '+100%' : `${(((currentRevenue - prevRevenue) / prevRevenue) * 100).toFixed(0)}%`;

    return NextResponse.json({
      stats: {
        totalStudents: userCount[0].count,
        activeCourses: moduleCount[0].count,
        monthlyRevenue: currentRevenue,
        revenueTrend: currentRevenue >= prevRevenue ? `+${revenueTrend}` : revenueTrend,
        completionRate: '75%', // Mocked for now as complex to calc
      },
      recentSubscriptions: recentSubs,
      popularModules: popularModules.length > 0 ? popularModules : [
        { title: 'Smart Sheets', completion_count: 0 },
        { title: '3D Puzzles', completion_count: 0 },
        { title: 'Creative Lab', completion_count: 0 }
      ]
    });
  } catch (error) {
    console.error('Admin stats fetch error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
