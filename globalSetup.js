const axios = require('axios');
require('dotenv').config();

module.exports = async () => {
  const res = await axios.get(
    `${process.env.BASE_URL}/login/${process.env.TEST_USERNAME}/${process.env.TEST_PASSWORD}`,
    { headers: { Accept: 'application/json' } }
  );
  process.env.TEST_CUSTOMER_ID = String(res.data.id);
};
