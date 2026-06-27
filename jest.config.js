module.exports = {
  testEnvironment: 'node',
  testTimeout: 15000,
  verbose: true,
  testMatch: ['**/tests/**/*.test.js'],
  maxWorkers: 1,
  globalSetup: './globalSetup.js',
};
