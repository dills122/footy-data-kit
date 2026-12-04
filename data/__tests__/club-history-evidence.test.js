import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const evidence = JSON.parse(
  readFileSync(new URL('../club-history-evidence.json', import.meta.url), 'utf8')
);
const hasEvent = (id, type, season) =>
  (evidence[id] ?? []).some((event) => event.type === type && event.season === season);

test('league resignations belong to the two historical Accrington identities', () => {
  assert.ok(hasEvent('accrington', 'resigned-from-league', 1892));
  assert.ok(hasEvent('accrington-stanley-1891', 'resigned-from-league', 1961));
  assert.ok(!hasEvent('accrington-stanley', 'resigned-from-league', 1961));
});

test('Aldershot liquidation and phoenix formation precede the new club’s first campaign', () => {
  for (const [id, type, date] of [
    ['aldershot', 'liquidated', '1992-03-25'],
    ['aldershot-town', 'phoenixFormed', '1992-04-22'],
  ]) {
    assert.ok(evidence[id].some((e) => e.type === type && e.season === 1991 && e.date === date));
  }
  assert.ok(!hasEvent('aldershot-town', 'liquidated', 1991));
});

test('Wimbledon’s move and name change fall in successive campaigns', () => {
  assert.ok(hasEvent('wimbledon', 'relocated', 2003));
  assert.ok(hasEvent('wimbledon', 'renamed', 2004));
  assert.ok(!hasEvent('afc-wimbledon', 'renamed', 2004));
});
