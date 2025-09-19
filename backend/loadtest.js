// k6 load test script for /api/features
import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '1m', target: 50 },
    { duration: '2m', target: 100 },
    { duration: '1m', target: 0 }
  ]
};

export default function () {
  // GET dashboard
  let res1 = http.get('http://localhost:3000/api/features');
  check(res1, { 'dashboard status 200': (r) => r.status === 200 });

  // GET feature detail
  let res2 = http.get('http://localhost:3000/api/features/1');
  check(res2, { 'detail status 200': (r) => r.status === 200 });

  // POST linter API
  let res3 = http.post('http://localhost:3000/api/lint', JSON.stringify({ code: 'let x = 1;' }), { headers: { 'Content-Type': 'application/json' } });
  check(res3, { 'lint status 200': (r) => r.status === 200 });

  sleep(1);
}
