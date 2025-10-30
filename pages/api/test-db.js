import pool from '@/lib/db';

export default async function handler(req, res) {
  try {
    const result = await pool.query('SELECT NOW()');
    res.status(200).json({
      status: '✅ Connected to Cloud SQL PostgreSQL',
      server_time: result.rows[0].now,
    });
  } catch (error) {
    console.error('❌ DB Error:', error);
    res.status(500).json({
      status: '❌ Connection failed',
      message: error.message,
    });
  }
}
