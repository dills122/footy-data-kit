import { Command } from 'commander';
import * as fs from 'node:fs';
import path from 'node:path';
import { validateReleaseNoteMarkdown } from '../../scripts/validate-release-notes.ts';
import type { ReleaseDiff } from './compare-football-data.ts';

type RenderOptions = {
  tag: string;
  diff: Pick<ReleaseDiff, 'summary'>;
  manualMarkdown?: string;
};
type BuildOptions = {
  tag: string;
  diffPath: string;
  manualPath?: string | null;
  outputPath?: string | null;
};

export function renderReleaseNotes({ tag, diff, manualMarkdown = '' }: RenderOptions) {
  const {
    beforeSeasonCount,
    afterSeasonCount,
    addedSeasonCount,
    removedSeasonCount,
    changedSeasonCount,
  } = diff.summary;
  const comparison = `Season comparison: ${beforeSeasonCount} before, ${afterSeasonCount} after, ${addedSeasonCount} added, ${removedSeasonCount} removed, ${changedSeasonCount} changed.`;
  const body = manualMarkdown.replace(/^# .*(?:\r?\n)+/, '').trim();
  const dataHeading = /^## Data Changes$/m;
  const summaryLine = /^Season comparison: .*$/m;
  const notes = summaryLine.test(body)
    ? body.replace(summaryLine, comparison)
    : dataHeading.test(body)
      ? body.replace(dataHeading, `## Data Changes\n\n${comparison}`)
      : `${body}\n\n## Data Changes\n\n${comparison}`.trim();
  return `# footy-data-kit ${tag}\n\n${notes}\n`;
}

export function buildReleaseNotes({ tag, diffPath, manualPath, outputPath }: BuildOptions) {
  const diff = JSON.parse(fs.readFileSync(diffPath, 'utf8')) as Pick<ReleaseDiff, 'summary'>;
  const manualMarkdown = manualPath ? fs.readFileSync(manualPath, 'utf8') : '';
  const notes = renderReleaseNotes({ tag, diff, manualMarkdown });

  if (manualPath) {
    const errors = validateReleaseNoteMarkdown(notes, { tag });
    if (errors.length) throw new Error(errors.join('\n'));
  }

  if (outputPath) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, notes);
  }

  return notes;
}

export function runCli(argv = process.argv) {
  const program = new Command();
  program
    .name('build-release-notes')
    .description(
      'Build user-facing release notes from a curated note plus generated release facts.'
    )
    .requiredOption('--tag <tag>', 'Release tag, for example v0.8.2')
    .requiredOption('--diff <path>', 'Path to release-diff.json')
    .option('--current <path>', 'Path to the generated all-seasons.json file')
    .option('--club-metadata <path>', 'Path to the generated club-metadata.json file')
    .option('--manual <path>', 'Optional curated release note markdown')
    .option('--output <path>', 'Optional path to write release-notes.md');

  program.parse(argv);
  const options = program.opts<{
    tag: string;
    diff: string;
    manual?: string;
    output?: string;
  }>();
  const notes = buildReleaseNotes({
    tag: options.tag,
    diffPath: path.resolve(process.cwd(), options.diff),
    manualPath: options.manual ? path.resolve(process.cwd(), options.manual) : null,
    outputPath: options.output ? path.resolve(process.cwd(), options.output) : null,
  });

  if (!options.output) {
    process.stdout.write(notes);
  }

  return notes;
}

export default {
  buildReleaseNotes,
  renderReleaseNotes,
  runCli,
};
