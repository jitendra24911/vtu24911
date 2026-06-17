import fs from 'fs';

async function checkCors() {
  const url = 'http://4.224.186.213/evaluation-service/notifications';
  try {
    const res = await fetch(url, {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:5174',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'authorization'
      }
    });
    console.log('OPTIONS Status:', res.status);
    console.log('Access-Control-Allow-Origin:', res.headers.get('access-control-allow-origin'));
  } catch (err) {
    console.error('OPTIONS error:', err.message);
  }
}

checkCors();
