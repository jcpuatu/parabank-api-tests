const axios = require('axios');
const { baseURL, username, password } = require('../src/config');

describe('Authentication', () => {
  describe('POST /login', () => {
    test('should return 200 and customer data with valid credentials', async () => {
      const start = Date.now();
      const res = await axios.get(`${baseURL}/login/${username}/${password}`, {
        headers: { Accept: 'application/json' },
      });
      const duration = Date.now() - start;

      expect(res.status).toBe(200);
      expect(res.data).toHaveProperty('id');
      expect(res.data).toHaveProperty('firstName');
      expect(res.data).toHaveProperty('lastName');
      expect(typeof res.data.id).toBe('number');
      expect(duration).toBeLessThan(5000);
    });

    test('should return customer ID as a number', async () => {
      const res = await axios.get(`${baseURL}/login/${username}/${password}`, {
        headers: { Accept: 'application/json' },
      });

      expect(typeof res.data.id).toBe('number');
      expect(res.data.id).toBeGreaterThan(0);
    });

    test('should return 400 with incorrect password', async () => {
      try {
        await axios.get(`${baseURL}/login/${username}/wrongpassword`, {
          headers: { Accept: 'application/json' },
        });
        throw new Error('Expected request to fail');
      } catch (err) {
        expect(err.response.status).toBe(400);
      }
    });

    test('should return 400 with a non-existent username', async () => {
      try {
        await axios.get(`${baseURL}/login/nonexistentuser999/anypassword`, {
          headers: { Accept: 'application/json' },
        });
        throw new Error('Expected request to fail');
      } catch (err) {
        expect(err.response.status).toBe(400);
      }
    });
  });
});
