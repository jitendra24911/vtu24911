import fs from 'fs';

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2dHUyNDkxMUB2ZWx0ZWNoLmVkdS5pbiIsImV4cCI6MTc4MTY3OTEzMSwiaWF0IjoxNzgxNjc4MjMxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYzkzZjA3OTgtZjgzZi00NGViLTk3NTQtZjRlYjk1MjE2Nzc2IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibXVkZGUgaml0ZW5kcmEgYmFidSIsInN1YiI6IjM5ZTdhODZlLWE0NTctNDQwMS04MzU2LWJmZTk4MWEzOWM4MiJ9LCJlbWFpbCI6InZ0dTI0OTExQHZlbHRlY2guZWR1LmluIiwibmFtZSI6Im11ZGRlIGppdGVuZHJhIGJhYnUiLCJyb2xsTm8iOiJ2dHUyNDkxMSIsImFjY2Vzc0NvZGUiOiJqdUZwaHYiLCJjbGllbnRJRCI6IjM5ZTdhODZlLWE0NTctNDQwMS04MzU2LWJmZTk4MWEzOWM4MiIsImNsaWVudFNlY3JldCI6Ill5cmV6ZmpEQnpXYXRuRGIifQ.wMYOnvb6y2ArxHAuHQ4Abg2krjQrSk9Gek_FpPw0cco";
const url = 'http://20.244.56.144/evaluation-service/notifications?page=1&limit=50';
const url2 = 'http://20.244.186.213/evaluation-service/notifications?page=1&limit=50';

async function run(u) {
  console.log('Fetching', u);
  try {
    const res = await fetch(u, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    console.log('Status:', res.status, res.statusText);
    const body = await res.text();
    console.log('Body:', body);
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
}

run(url2);
