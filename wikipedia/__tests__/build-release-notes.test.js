import { renderReleaseNotes } from '../data/build-release-notes.js';
import { diffFootballData } from '../data/compare-football-data.js';

const season = (team) => ({ seasons: { 1961: { tier1: { table: [{ team }] } } } });
const before = season('Hartlepool United');
test.each([
  ['identical season', season('Hartlepool United'), 0],
  ['historical name correction', season('Hartlepools United'), 1],
  [
    'previously unreported season field',
    { seasons: { 1961: { ...before.seasons[1961], extra: true } } },
    1,
  ],
])('%s renders the measured season count', (_, after, changed) => {
  const diff = diffFootballData(before, after);
  const notes = renderReleaseNotes({
    tag: 'v1.2.0',
    diff,
    manualMarkdown:
      '# v1.2.0\n\n## Data Changes\n\nSeason comparison: out of date.\n\nCorrects historical standings.',
  });
  expect(notes.match(/Season comparison:/g)).toHaveLength(1);
  expect(notes).toContain(`1 before, 1 after, 0 added, 0 removed, ${changed} changed.`);
  expect(notes).toContain('Corrects historical standings.');
});
