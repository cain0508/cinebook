require('dotenv').config();
const db = require('./config/db');

(async () => {
  try {
    // Remove old broken test transactions (NULL payment_type = inserted incorrectly)
    const [result] = await db.query(
      "DELETE FROM `TRANSACTION` WHERE payment_type IS NULL"
    );
    console.log(`🗑  Deleted ${result.affectedRows} old NULL transactions`);

    // Also remove orphaned test reservations that have no linked transaction
    const [result2] = await db.query(`
      DELETE FROM RESERVATION 
      WHERE res_code NOT IN (SELECT res_id FROM \`TRANSACTION\` WHERE res_id IS NOT NULL)
      AND date < CURDATE()
    `);
    console.log(`🗑  Deleted ${result2.affectedRows} old orphaned reservations`);

    // Show clean state
    const [[{ tc }]] = await db.query('SELECT COUNT(*) as tc FROM `TRANSACTION`');
    const [[{ rc }]] = await db.query('SELECT COUNT(*) as rc FROM RESERVATION');
    console.log(`\n✅ Clean state:`);
    console.log(`   Transactions: ${tc}`);
    console.log(`   Reservations: ${rc}`);

    // Show remaining transactions
    const [txns] = await db.query('SELECT * FROM `TRANSACTION` ORDER BY trans_no');
    console.log('\nRemaining transactions:');
    txns.forEach(t => console.log(`  trans_no=${t.trans_no} | user=${t.user_id} | amount=₹${t.total_payment} | payment=${t.payment_type} | date=${t.trans_date}`));

    process.exit(0);
  } catch(e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
