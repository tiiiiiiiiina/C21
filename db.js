require('dotenv').config();

const { Pool } = require('pg');

const isVercel = process.env.VERCEL === '1';
const localConnection = {
  host: process.env.PGHOST,
  port: process.env.PGPORT ? Number(process.env.PGPORT) : undefined,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE || 'blogdb',
  ssl: isVercel ? true : undefined,
};

const connectionString = process.env.DATABASE_URL;
let connection = localConnection;
if (connectionString && (isVercel || !localConnection.host)) {
  const url = new URL(connectionString);
  if (isVercel) {
    url.searchParams.set('sslmode', 'verify-full');
  }
  connection = { connectionString: url.toString() };
}

const pool = new Pool(connection);

module.exports = pool;
