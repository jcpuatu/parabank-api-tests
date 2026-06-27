const axios = require('axios');
const { baseURL } = require('../src/config');
const { authHeaders } = require('../src/auth');

describe('Transactions', () => {
  let customerId;
  let fromAccountId;
  let toAccountId;

  beforeAll(async () => {
    customerId = parseInt(process.env.TEST_CUSTOMER_ID);

    const res = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
      headers: authHeaders(),
    });

    fromAccountId = res.data[0].id;
    toAccountId = res.data[1]?.id ?? res.data[0].id;
  });

  describe('POST /transfer', () => {
    test('should return 200 when transferring a valid amount between accounts', async () => {
      const res = await axios.post(
        `${baseURL}/transfer?fromAccountId=${fromAccountId}&toAccountId=${toAccountId}&amount=10.00`,
        null,
        { headers: authHeaders() }
      );

      expect(res.status).toBe(200);
    });

    // Parabank demo does not enforce balance limits via REST — this documents the actual behavior.
    // A real banking system would return 400/422 for over-balance transfers.
    test('over-balance transfer returns 200 in Parabank demo (no balance enforcement via REST)', async () => {
      const res = await axios.post(
        `${baseURL}/transfer?fromAccountId=${fromAccountId}&toAccountId=${toAccountId}&amount=9999999.00`,
        null,
        { headers: authHeaders() }
      );

      expect(res.status).toBe(200);
    });
  });

  describe('GET /accounts/:accountId/transactions', () => {
    test('should return 200 and a list of transactions', async () => {
      const res = await axios.get(`${baseURL}/accounts/${fromAccountId}/transactions`, {
        headers: authHeaders(),
      });

      expect(res.status).toBe(200);
      expect(Array.isArray(res.data)).toBe(true);
      expect(res.data.length).toBeGreaterThan(0);
    });

    test('each transaction should have required fields', async () => {
      const res = await axios.get(`${baseURL}/accounts/${fromAccountId}/transactions`, {
        headers: authHeaders(),
      });

      res.data.forEach((tx) => {
        expect(tx).toHaveProperty('id');
        expect(tx).toHaveProperty('amount');
        expect(tx).toHaveProperty('type');
        expect(tx).toHaveProperty('date');
      });
    });

    test('transfer should appear in transaction history', async () => {
      const transferAmount = 5.00;

      await axios.post(
        `${baseURL}/transfer?fromAccountId=${fromAccountId}&toAccountId=${toAccountId}&amount=${transferAmount}`,
        null,
        { headers: authHeaders() }
      );

      const res = await axios.get(`${baseURL}/accounts/${fromAccountId}/transactions`, {
        headers: authHeaders(),
      });

      const found = res.data.some((tx) => tx.amount === transferAmount);
      expect(found).toBe(true);
    });
  });
});
