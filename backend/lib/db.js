import mysql from 'mysql2/promise';

// Reusing the connection pool to prevent exhausting connections
let pool;

export async function getDbConnection() {
    if (!pool) {
        const requiredSettings = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
        const missingSettings = requiredSettings.filter((setting) => !process.env[setting]);
        if (missingSettings.length > 0) {
            throw new Error(`Missing database configuration: ${missingSettings.join(', ')}`);
        }

        pool = mysql.createPool({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }
    return pool;
}
