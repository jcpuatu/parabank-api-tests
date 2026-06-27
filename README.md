# Parabank API Tests

REST API test suite for [Parabank](https://parabank.parasoft.com) — a demo banking application by Parasoft.

This project tests the same application as [parabank-playwright](https://github.com/jcpuatu/parabank-playwright), but at the API layer instead of the UI layer — demonstrating layered test coverage across both channels.

## Tech stack

- **Jest** — test runner
- **Axios** — HTTP client
- **dotenv** — environment-based configuration
- **GitHub Actions** — CI on every push

## Test coverage

| File | Scope |
|---|---|
| `auth.test.js` | Login (valid/invalid credentials), session cookie verification |
| `accounts.test.js` | List accounts, get account by ID, field schema validation |
| `transactions.test.js` | Fund transfer, transaction history, transfer reflected in history |
| `loans.test.js` | Loan approved, loan declined, response schema |
| `billpay.test.js` | Valid payment, payee confirmation, error on missing/invalid fields |

## Setup

**1. Clone the repo**
```bash
git clone https://github.com/jcpuatu/parabank-api-tests.git
cd parabank-api-tests
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure credentials**

Copy `.env.example` to `.env` and fill in your Parabank credentials:
```bash
cp .env.example .env
```

```
BASE_URL=https://parabank.parasoft.com/parabank/services/bank
TEST_USERNAME=your_username
TEST_PASSWORD=your_password
```

> Register a free account at [parabank.parasoft.com](https://parabank.parasoft.com) — you need at least two accounts to run transfer tests.

## Running tests

```bash
# Run all tests
npm test

# Run with verbose output
npm run test:verbose

# Run a specific file
npm run test:auth
npm run test:accounts
npm run test:transactions
npm run test:loans
npm run test:billpay
```

## Project structure

```
parabank-api-tests/
├── .github/
│   └── workflows/
│       └── test.yml          # CI pipeline
├── src/
│   ├── config.js             # Reads .env, exports base URL and credentials
│   └── auth.js               # Login helper, session cookie management
├── tests/
│   ├── auth.test.js
│   ├── accounts.test.js
│   ├── transactions.test.js
│   ├── loans.test.js
│   └── billpay.test.js
├── .env.example
├── jest.config.js
└── package.json
```

## CI

Tests run automatically on every push to `main` via GitHub Actions. Credentials are stored as repository secrets (`BASE_URL`, `TEST_USERNAME`, `TEST_PASSWORD`).
