const https = require('https');

const url = 'https://e5b81dd4-d3ad-46af-983e-909fc1f23187-00-1ukrcic532wrb.kirk.replit.dev/api/match/status';

console.log('Testing URL:', url);

https.get(url, (res) => {
  console.log('StatusCode:', res.statusCode);
  
  res.on('data', (d) => {
    process.stdout.write(d);
  });

}).on('error', (e) => {
  console.error('Error:', e);
});
