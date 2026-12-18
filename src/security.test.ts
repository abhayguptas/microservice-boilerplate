import request from 'supertest';
import app from './app';

describe('Security Headers', () => {
  test('should not disclose X-Powered-By header', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers).not.toHaveProperty('x-powered-by');
  });
});
