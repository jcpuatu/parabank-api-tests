require('dotenv').config();

module.exports = {
  baseURL: process.env.BASE_URL || 'https://parabank.parasoft.com/parabank/services/bank',
  username: process.env.TEST_USERNAME,
  password: process.env.TEST_PASSWORD,
};
