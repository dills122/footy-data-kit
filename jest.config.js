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
    '<rootDir>/scripts/__tests__/release-coverage.spec.js',
  ],
  coverageThreshold: { global: { statements: 95 } },
  collectCoverageFrom: [
    // Maintained runtime code, including CLI wrappers. Legacy rsssf/, generated
    // data-output/, and development/test tooling (.mjs/.cjs) are outside scope.
    'wikipedia/**/*.{js,ts}',
    'scripts/**/*.{js,ts}',
    // Archive CSV workflow (scripts/csv-data/README.md), outside the Wikipedia pipeline.
    '!scripts/csv-data/generate-tier-files.js', // Split england.csv by tier.
    '!scripts/csv-data/group-by-season-from-tier-files.js', // Partition those CSVs by season.
    '!scripts/csv-data/generate-club-name-ids.js', // Extract the archive club-name list.
    '!scripts/csv-data/tier1-league-tables-parser.js', // Reconstruct standings from grouped CSVs.
    '!scripts/csv-data/tier1-promotion-relegation-stats.js', // Summarize archive standings.
    // Test harnesses and fixtures exercise the pipeline.
    '!**/__tests__/**',
    '!**/__integration_tests__/**',
    // These contracts contain only types and have no executable statements.
    '!wikipedia/models/output-file.ts',
    '!wikipedia/models/wikipedia.ts',
  ],
};

export default config;
