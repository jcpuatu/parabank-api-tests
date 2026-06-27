const axios = require('axios');
const { baseURL } = require('../src/config');
const { authHeaders } = require('../src/auth');

describe('Loan Requests', () => {
  let customerId;
  let accountId;

  beforeAll(async () => {
    customerId = parseInt(process.env.TEST_CUSTOMER_ID);

    const res = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
      headers: authHeaders(),
    });
    accountId = res.data[0].id;
  });

  describe('POST /requestLoan', () => {
    test('should return 200 with a loan decision and required response fields', async () => {
      const res = await axios.post(
        `${baseURL}/requestLoan?fromAccountId=${accountId}&loanAmount=100&downPayment=10`,
        null,
        { headers: authHeaders() }
      );

      expect(res.status).toBe(200);
      expect(res.data).toHaveProperty('approved');
      expect(res.data).toHaveProperty('responseDate');
      expect(typeof res.data.approved).toBe('boolean');
    });

    test('should return 200 and declined status for an excessive loan amount', async () => {
      const res = await axios.post(
        `${baseURL}/requestLoan?fromAccountId=${accountId}&loanAmount=1000000&downPayment=100`,
        null,
        { headers: authHeaders() }
      );

      expect(res.status).toBe(200);
      expect(res.data).toHaveProperty('approved');
      expect(res.data.approved).toBe(false);
      expect(res.data).toHaveProperty('message');
    });

    test('approved loan response should include a new account ID', async () => {
      const res = await axios.post(
        `${baseURL}/requestLoan?fromAccountId=${accountId}&loanAmount=100&downPayment=10`,
        null,
        { headers: authHeaders() }
      );

      if (res.data.approved) {
        expect(res.data).toHaveProperty('accountId');
        expect(typeof res.data.accountId).toBe('number');
      }
    });
  });
});
