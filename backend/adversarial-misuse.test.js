const request = require('supertest');
const app = require('./app');

describe('Adversarial Misuse Test', () => {
  it('should return 400 for invalid feature id', async () => {
    const res = await request(app).get('/api/features/invalid');
    expect(res.statusCode).toBe(400);
  });

  it('should return 404 for non-existent feature', async () => {
    const res = await request(app).get('/api/features/999999');
    expect(res.statusCode).toBe(404);
  });

  it('should return 405 for POST to GET-only endpoint', async () => {
    const res = await request(app).post('/api/features/1');
    expect(res.statusCode).toBe(405);
  });
});
