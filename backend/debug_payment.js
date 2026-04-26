require('dotenv').config();
const db = require('./config/db');

(async () => {
  try {
    // Check if trans_no is auto_increment
    const [rows] = await db.query(`
      SELECT COLUMN_NAME, COLUMN_DEFAULT, EXTRA, COLUMN_KEY
      FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = 'movie_ticket_booking'
      AND TABLE_NAME = 'TRANSACTION'
      AND COLUMN_NAME = 'trans_no'
    `);
    console.log('trans_no column info:', rows[0]);

    // Check if res_code is auto_increment
    const [rows2] = await db.query(`
      SELECT COLUMN_NAME, COLUMN_DEFAULT, EXTRA, COLUMN_KEY
      FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = 'movie_ticket_booking'
      AND TABLE_NAME = 'RESERVATION'
      AND COLUMN_NAME = 'res_code'
    `);
    console.log('res_code column info:', rows2[0]);

    // Check if user_id=1 exists
    const [u] = await db.query('SELECT user_id, user_name FROM USER WHERE user_id = 1');
    console.log('User id=1:', u[0] || 'NOT FOUND');

    // Try the exact same insert the PaymentPage does
    console.log('\nSimulating PaymentPage POST /reservations...');
    const resR = await db.query(
      'INSERT INTO RESERVATION (name, cont_num, date, user_id) VALUES (?,?,CURDATE(),?)',
      ['Test Name', '9876543210', 1]
    );
    const res_code = resR[0].insertId;
    console.log('res_code:', res_code);

    console.log('\nSimulating PaymentPage POST /transactions...');
    const txR = await db.query(
      `INSERT INTO \`TRANSACTION\` (user_id, res_id, trans_date, start_date, end_date, total_payment, payment_type)
       VALUES (?, ?, CURDATE(), ?, ?, ?, ?)`,
      [1, res_code, null, null, 500, 'UPI']
    );
    console.log('trans_no:', txR[0].insertId);

    // cleanup
    await db.query('DELETE FROM `TRANSACTION` WHERE res_id = ?', [res_code]);
    await db.query('DELETE FROM RESERVATION WHERE res_code = ?', [res_code]);
    console.log('\n✅ Full flow works!');
    process.exit(0);
  } catch(e) {
    console.error('\n❌ Error:', e.message);
    console.error('SQL State:', e.sqlState, '| Error no:', e.errno);
    process.exit(1);
  }
})();
