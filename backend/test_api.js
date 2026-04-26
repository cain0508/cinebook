// Quick diagnostic script — run with: node test_api.js
const http = require('http');

function get(path) {
  return new Promise((resolve) => {
    http.get(`http://localhost:3001${path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        console.log(`\n=== GET ${path} (${res.statusCode}) ===`);
        try {
          const json = JSON.parse(data);
          if (Array.isArray(json.data)) {
            console.log(`  → ${json.data.length} records`);
            if (json.data.length > 0) console.log('  → First:', JSON.stringify(json.data[0]));
          } else {
            console.log('  → Response:', JSON.stringify(json).substring(0, 200));
          }
        } catch {
          console.log('  → Raw:', data.substring(0, 200));
        }
        resolve();
      });
    }).on('error', (e) => {
      console.log(`\n=== GET ${path} ERROR ===`);
      console.log('  →', e.message);
      resolve();
    });
  });
}

(async () => {
  await get('/');
  await get('/movies');
  await get('/cinemas');
  await get('/payment-types');
  console.log('\n✅ Done');
  process.exit(0);
})();
