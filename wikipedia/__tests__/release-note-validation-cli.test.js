import { jest } from '@jest/globals';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

test('validates the package version by default and reports missing notes in an all-release audit', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-audit-'));
  const cli = { cwd: () => root, exitCode: 0 };
  jest.unstable_mockModule('node:process', () => ({ default: cli }));
  const { runCli } = await import('../../scripts/validate-release-notes.ts');
  const args = ['node', 'validate', '--manifest', 'history.json', '--notes-dir', '.'];
  try {
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ version: '1.0.0' }));
    fs.writeFileSync(
      path.join(root, 'history.json'),
      JSON.stringify(
        ['v1.0.0', 'v0.9.0'].map((tag) => ({ tag, title: tag, summary: 'Updated seasons' }))
      )
    );
    fs.writeFileSync(
      path.join(root, 'v1.0.0.md'),
      '# v1.0.0\n\n## Summary\nAdded seasons.\n## Data Changes\nUpdated tables.\n## Validation\nChecked fixtures.'
    );
    expect(runCli(args)).toMatchObject({ tag: 'v1.0.0', errors: [] });
    expect(cli.exitCode).toBe(0);
    const error = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(runCli([...args, '--all']).errors).toEqual(['Release note not found: v0.9.0.md']);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('v0.9.0.md'));
    expect(cli.exitCode).toBe(1);
  } finally {
    jest.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('an all-release audit identifies the malformed manifest entry and its missing note', async () => {
  const { validateReleaseNotes } = await import('../../scripts/validate-release-notes.ts');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-manifest-'));
  try {
    const audit = () =>
      validateReleaseNotes({
        rootDir: root,
        manifestPath: 'history.json',
        all: true,
        notesDir: '.',
      });
    expect(audit().errors).toContain('Release manifest not found: history.json');
    fs.writeFileSync(path.join(root, 'history.json'), '{}');
    expect(audit().errors).toEqual(['Release manifest must be an array.']);
    fs.writeFileSync(
      path.join(root, 'history.json'),
      JSON.stringify([{ tag: 'preview', summary: 'Draft release' }])
    );
    expect(audit().errors).toEqual(
      expect.arrayContaining([
        'Release manifest entry 1 must have a semver tag like v1.0.0.',
        'Release manifest entry 1 must include a non-empty title.',
        'Release note not found: preview.md',
      ])
    );
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
