const axios = require('axios');
const { baseURL } = require('../src/config');
const { authHeaders } = require('../src/auth');

describe('Account Management', () => {
  let customerId;

  beforeAll(() => {
    customerId = parseInt(process.env.TEST_CUSTOMER_ID);
  });

  describe('GET /customers/:customerId/accounts', () => {
    test('should return 200 and a list of accounts', async () => {
      const res = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
        headers: authHeaders(),
      });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.data)).toBe(true);
      expect(res.data.length).toBeGreaterThan(0);
    });

    test('each account should have required fields', async () => {
      const res = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
        headers: authHeaders(),
      });

      res.data.forEach((account) => {
        expect(account).toHaveProperty('id');
        expect(account).toHaveProperty('balance');
        expect(account).toHaveProperty('type');
        expect(typeof account.id).toBe('number');
        expect(typeof account.balance).toBe('number');
      });
    });

    test('should return an error for a non-existent customer ID', async () => {
      let res;
      try {
        res = await axios.get(`${baseURL}/customers/9999999/accounts`, {
          headers: authHeaders(),
        });
      } catch (err) {
        expect(err.response.status).toBeGreaterThanOrEqual(400);
        return;
      }
      throw new Error(`Expected request to fail but got status ${res.status}`);
    });
  });

  describe('GET /accounts/:accountId', () => {
    test('should return 200 and account details', async () => {
      const listRes = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
        headers: authHeaders(),
      });
      const id = listRes.data[0].id;

      const res = await axios.get(`${baseURL}/accounts/${id}`, {
        headers: authHeaders(),
      });

      expect(res.status).toBe(200);
      expect(res.data.id).toBe(id);
      expect(res.data).toHaveProperty('balance');
      expect(res.data).toHaveProperty('type');
      expect(res.data).toHaveProperty('customerId');
    });

    test('should return an error for a non-existent account ID', async () => {
      let res;
      try {
        res = await axios.get(`${baseURL}/accounts/9999999`, {
          headers: authHeaders(),
        });
      } catch (err) {
        expect(err.response.status).toBeGreaterThanOrEqual(400);
        return;
      }
      throw new Error(`Expected request to fail but got status ${res.status}`);
    });
  });
});
