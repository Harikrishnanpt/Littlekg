const { getDbConnection } = require('./lib/db');

async function testConn() {
  try {
    const db = await getDbConnection();
    const [rows] = await db.execute('SELECT 1 as result');
    console.log('DB Connection successful:', rows);
    process.exit(0);
  } catch (err) {
    console.error('DB Connection failed:', err);
    process.exit(1);
  }
}

testConn();
