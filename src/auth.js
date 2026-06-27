const axios = require('axios');
const { baseURL, username, password } = require('./config');

async function login(user = username, pass = password) {
  const res = await axios.get(`${baseURL}/login/${user}/${pass}`, {
    headers: { Accept: 'application/json' },
  });
  return { customerId: res.data.id };
}

function authHeaders() {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

module.exports = { login, authHeaders };
