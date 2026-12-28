// `npm run test:fuse`: runs every editor's export on a Spectrum in Fuse. Separate from
// `npm test` because Fuse windows open and close while it runs, and it is slow.
const nextJest = require('next/jest');

module.exports = nextJest({ dir: './' })({
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  testMatch: ['<rootDir>/tests/fuse/**/*.fuse.ts'],
  maxWorkers: 3, // three Fuse windows at once
  testTimeout: 300000,
});
