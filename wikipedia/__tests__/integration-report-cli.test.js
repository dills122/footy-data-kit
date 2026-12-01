import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runIntegrationCoverageReport } from '../../scripts/report-integration-coverage.js';

test('reports the selected dataset in both machine-readable and human-readable formats', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'integration-report-'));
  const dataset = path.join(root, 'empty.json');
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  try {
    fs.writeFileSync(dataset, JSON.stringify({ seasons: {} }));
    runIntegrationCoverageReport(['--dataset', dataset, '--json']);
    const report = JSON.parse(log.mock.calls[0][0]);
    expect(report).toMatchObject({ totalSeasonCount: 0, seasonCoveragePercent: 0 });
    expect(report.fixturePageCount).toBeGreaterThan(0);
    runIntegrationCoverageReport(['--dataset', dataset]);
    expect(log.mock.calls[1][0]).toContain('Club Metadata Coverage');
    expect(() => runIntegrationCoverageReport(['--unknown'])).toThrow(
      'Unknown argument: --unknown'
    );
  } finally {
    log.mockRestore();
    fs.rmSync(root, { recursive: true, force: true });
  }
});
