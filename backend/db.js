const mysql = require('mysql2/promise');

let pool = null;

const initDB = async () => {
  const {
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD,
    DB_NAME,
  } = process.env;

  if (!DB_HOST) return null;

  pool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT || 3306,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  // simple test
  try {
    await pool.query('SELECT 1');
    console.log('MySQL pool created');
    return pool;
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
    pool = null;
    return null;
  }
};

const getPool = () => pool;

module.exports = { initDB, getPool };
