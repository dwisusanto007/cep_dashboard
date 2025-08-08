module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.cjs'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/tests/'
  ],
  verbose: true,
  transform: {
    '^.+\\.(js|jsx|cjs)$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'cjs'],
  testTimeout: 10000
};
