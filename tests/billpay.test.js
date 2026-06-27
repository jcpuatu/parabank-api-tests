const axios = require('axios');
const { baseURL } = require('../src/config');
const { authHeaders } = require('../src/auth');

// Parabank's REST bill pay endpoint expects XML, not JSON.
const payeeXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<payee>
  <name>Test Utility Co.</name>
  <address>
    <street>123 Main St</street>
    <city>Anytown</city>
    <state>CA</state>
    <zipCode>12345</zipCode>
  </address>
  <phoneNumber>555-123-4567</phoneNumber>
  <accountNumber>987654321</accountNumber>
  <routingNumber>021000021</routingNumber>
</payee>`;

const emptyPayeeXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><payee></payee>`;

function xmlHeaders() {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/xml',
  };
}

describe('Bill Payment', () => {
  let customerId;
  let accountId;

  beforeAll(async () => {
    customerId = parseInt(process.env.TEST_CUSTOMER_ID);

    const res = await axios.get(`${baseURL}/customers/${customerId}/accounts`, {
      headers: authHeaders(),
    });
    accountId = res.data[0].id;
  });

  describe('POST /billpay', () => {
    test('should return 200 for a valid bill payment', async () => {
      const res = await axios.post(
        `${baseURL}/billpay?accountId=${accountId}&amount=25`,
        payeeXml,
        { headers: xmlHeaders() }
      );

      expect(res.status).toBe(200);
      expect(res.data).toHaveProperty('payeeName');
      expect(res.data).toHaveProperty('amount');
      expect(res.data.amount).toBe(25);
    });

    test('payment response should confirm payee name matches the request', async () => {
      const res = await axios.post(
        `${baseURL}/billpay?accountId=${accountId}&amount=10`,
        payeeXml,
        { headers: xmlHeaders() }
      );

      expect(res.data.payeeName).toBe('Test Utility Co.');
    });

    // FINDING: Parabank REST /billpay accepts amount=0 without returning an error.
    // Real banking systems should reject zero-amount payments (400/422).
    // This documents actual API behavior, not expected behavior.
    test('Parabank accepts amount=0 in bill pay (no amount validation in REST layer)', async () => {
      const res = await axios.post(
        `${baseURL}/billpay?accountId=${accountId}&amount=0`,
        payeeXml,
        { headers: xmlHeaders() }
      );

      expect(res.status).toBe(200);
    });

    // FINDING: Parabank REST /billpay accepts an empty payee body without returning an error.
    // Real systems should validate required payee fields.
    // This documents actual API behavior, not expected behavior.
    test('Parabank accepts missing payee fields in bill pay (no field validation in REST layer)', async () => {
      const res = await axios.post(
        `${baseURL}/billpay?accountId=${accountId}&amount=10`,
        emptyPayeeXml,
        { headers: xmlHeaders() }
      );

      expect(res.status).toBe(200);
    });
  });
});
