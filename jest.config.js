/**
 * @type {import('jest').Config}
 */
const config = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.ts$': '<rootDir>/scripts/jest-typescript-transformer.cjs',
  },
  extensionsToTreatAsEsm: ['.ts'],
  moduleFileExtensions: ['js', 'ts', 'json'],
  modulePathIgnorePatterns: ['<rootDir>/.claude/worktrees/'],
  setupFiles: ['<rootDir>/wikipedia/__tests__/test-setup.js'],
  testMatch: [
    '<rootDir>/wikipedia/__tests__/**/*.test.js',
    '<rootDir>/wikipedia/__tests__/**/*.spec.js',
  ],
  collectCoverageFrom: [
    'wikipedia/**/*.js',
    'wikipedia/data/season-rules.ts',
    'wikipedia/data/verify-json-schemas.ts',
    'wikipedia/parser-core/wiki-overview-parser.ts',
    'scripts/**/*.js',
    '!**/__tests__/**',
  ],
};

export default config;
