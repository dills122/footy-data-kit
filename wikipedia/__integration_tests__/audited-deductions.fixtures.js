import { readFileSync } from 'node:fs';

// The competition fixtures retain the printed outcome column. Compose its
// expected export value with the independently audited net points difference.
const fixture = readFileSync(
  new URL('./fixtures/row-linked-deductions.tsv', import.meta.url),
  'utf8'
);
const amounts = new Map(
  fixture
    .trimEnd()
    .split('\n')
    .slice(1)
    .map((line) => {
      const [year, tier, division, team, amount] = line.split('\t');
      return [[year, tier, division, team].join('/'), Number(amount)];
    })
);
export function auditedNotes(year, tier, division, team, outcome) {
  const amount = amounts.get([year, 'tier' + tier, division || '—', team].join('/'));
  if (!amount) return outcome;
  const deduction = amount + (amount === 1 ? ' point' : ' points') + ' deducted';
  return outcome ? outcome + '; ' + deduction : deduction;
}
