const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host:     process.env.DB_HOST || 'localhost',
  user:     process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'movie_ticket_booking',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,   // Return DATE/DATETIME as 'YYYY-MM-DD' strings (no timezone shift)
  timezone: '+05:30',  // IST — keeps dates in sync with your local MySQL server
});

// Promisified pool for async/await support
const db = pool.promise();

// Test connection on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
    return;
  }
  console.log('✅ MySQL Connected to database:', process.env.DB_NAME);
  connection.release();
});

module.exports = db;