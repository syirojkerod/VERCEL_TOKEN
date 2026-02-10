require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

(async () => {
  const {
    DB_HOST = '127.0.0.1',
    DB_PORT = 3306,
    DB_USER = 'root',
    DB_PASSWORD = '',
    DB_NAME = 'smp_registration',
  } = process.env;

  try {
    console.log('Connecting to MySQL server...');
    const conn = await mysql.createConnection({ host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD });

    console.log(`Creating database ${DB_NAME} if not exists...`);
    await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

    await conn.end();

    const pool = await mysql.createPool({ host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD, database: DB_NAME });

    const sqlPath = path.join(__dirname, '..', 'sql', 'create_registrations_table.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('Creating table registrations if not exists...');
    await pool.query(sql);

    await pool.end();
    console.log('Database and table ready.');
  } catch (err) {
    console.error('Init DB failed:', err.message);
    process.exit(1);
  }
})();
