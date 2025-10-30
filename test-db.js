require('dotenv').config();
const { Client } = require('pg');

console.log('Connecting to:', process.env.DATABASE_URL);

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    require: true,
    rejectUnauthorized: false, // 🚀 penting untuk lewati verifikasi sertifikat
  },
});

client.connect()
  .then(() => console.log('✅ Connected to Cloud SQL PostgreSQL'))
  .catch(err => console.error('❌ Connection error:', err))
  .finally(() => client.end());
