require('dotenv').config();
const db = require('./config/db');

(async () => {
  try {
    const [txnCols]  = await db.query('DESCRIBE `TRANSACTION`');
    const [resCols]  = await db.query('DESCRIBE RESERVATION');
    const [payCols]  = await db.query('DESCRIBE PAYMENT');
    const [userCols] = await db.query('DESCRIBE USER');

    console.log('\n=== TRANSACTION columns ===');
    txnCols.forEach(c => console.log(` ${c.Field} (${c.Type}) ${c.Null==='NO'?'NOT NULL':''} ${c.Key} ${c.Default??''}`));

    console.log('\n=== RESERVATION columns ===');
    resCols.forEach(c => console.log(` ${c.Field} (${c.Type}) ${c.Null==='NO'?'NOT NULL':''} ${c.Key} ${c.Default??''}`));

    console.log('\n=== PAYMENT columns ===');
    payCols.forEach(c => console.log(` ${c.Field} (${c.Type}) ${c.Null==='NO'?'NOT NULL':''} ${c.Key} ${c.Default??''}`));

    console.log('\n=== USER columns ===');
    userCols.forEach(c => console.log(` ${c.Field} (${c.Type}) ${c.Null==='NO'?'NOT NULL':''} ${c.Key} ${c.Default??''}`));

    // Test creating a reservation and transaction (dry run)
    console.log('\n=== Test POST /reservations flow ===');
    const [users] = await db.query('SELECT user_id FROM USER LIMIT 1');
    if (users.length === 0) {
      console.log('No users in DB — inserting test user...');
      await db.query('INSERT INTO USER (user_name, user_age, user_address, user_number) VALUES (?,?,?,?)',
        ['Test User', 22, 'Delhi', '9999999999']);
    }
    const [u] = await db.query('SELECT user_id FROM USER LIMIT 1');
    const uid = u[0].user_id;
    console.log('Using user_id:', uid);

    // Insert reservation
    const [r] = await db.query(
      'INSERT INTO RESERVATION (name, cont_num, date, user_id) VALUES (?,?,CURDATE(),?)',
      ['Test Booking', '9999999999', uid]
    );
    const res_code = r.insertId;
    console.log('Reservation created, res_code:', res_code);

    // Try transaction insert — figure out what columns exist
    try {
      const [t] = await db.query(
        'INSERT INTO `TRANSACTION` (user_id, res_id, trans_date, total_payment, payment_type) VALUES (?,?,CURDATE(),?,?)',
        [uid, res_code, 500, 'UPI']
      );
      console.log('Transaction created, trans_no:', t.insertId);
    } catch(e) {
      console.log('Transaction insert error:', e.message);
    }

    // Cleanup
    await db.query('DELETE FROM `TRANSACTION` WHERE res_id = ?', [res_code]);
    await db.query('DELETE FROM RESERVATION WHERE res_code = ?', [res_code]);
    console.log('\nCleanup done');
    process.exit(0);
  } catch(e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
