// Tests the actual HTTP endpoints on port 3001
require('dotenv').config();
const http = require('http');

function post(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const opts = {
      hostname: 'localhost', port: 3001, path,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
    };
    const req = http.request(opts, (res) => {
      let d = '';
      res.on('data', chunk => d += chunk);
      res.on('end', () => {
        console.log(`POST ${path} → ${res.statusCode}`);
        try { console.log('  Body:', JSON.stringify(JSON.parse(d)).substring(0, 300)); }
        catch { console.log('  Raw:', d.substring(0, 300)); }
        resolve({ status: res.statusCode, body: d });
      });
    });
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

(async () => {
  try {
    // Step 1: Create reservation
    const r1 = await post('/reservations', {
      name: 'Test User', cont_num: '9876543210', user_id: 1, cinema_id: 1
    });
    const res_code = JSON.parse(r1.body)?.data?.res_code;
    console.log('\nres_code from API:', res_code);

    if (!res_code) { console.log('❌ Reservation failed'); process.exit(1); }

    // Step 2: Create transaction
    const r2 = await post('/transactions', {
      user_id: 1, res_id: res_code, total_payment: 500, payment_type: 'UPI'
    });
    const trans_no = JSON.parse(r2.body)?.data?.trans_no;
    console.log('\ntrans_no from API:', trans_no);

    if (r2.status === 201) console.log('\n✅ Full payment flow works via HTTP!');
    else console.log('\n❌ Transaction failed with status:', r2.status);

    process.exit(0);
  } catch(e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
})();
