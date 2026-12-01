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
    // Maintained runtime code, including CLI wrappers. Legacy rsssf/, generated
    // data-output/, and development/test tooling (.mjs/.cjs) are outside scope.
    'wikipedia/**/*.{js,ts}',
    'scripts/**/*.{js,ts}',
    // Test harnesses and fixtures exercise the pipeline.
    '!**/__tests__/**',
    '!**/__integration_tests__/**',
    // These contracts contain only types and have no executable statements.
    '!wikipedia/models/output-file.ts',
    '!wikipedia/models/wikipedia.ts',
  ],
};

export default config;
