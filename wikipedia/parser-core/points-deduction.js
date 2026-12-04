const words =
  'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(
    ' '
  );
const amount = '(\\d+|' + words.join('|') + ')';
const points = amount + '[- ]points?\\b';
const penalty = new RegExp(
  '\\b(?:deducted|docked)\\s+(?:a (?:further|total of) )?' +
    points +
    '|\\ba further ' +
    points +
    '|\\b' +
    points +
    ' (?:deduction|penalty|deducted|docked)\\b',
  'gi'
);
const reduced = new RegExp('\\breduced to ' + amount + '\\b', 'i');
const numeric = (value) =>
  Number.isNaN(Number(value)) ? words.indexOf(value.toLowerCase()) : Number(value);

// A shared reference may state separate penalties for two clubs, or one
// joint penalty. Only split when a new subject starts another deduction.
function netDeduction(text, team = '', season = '') {
  const clauses = text.split(
    /(?:;\s*|\s+and\s+)(?=[A-Z][\w' .-]*? (?:were |had )?(?:deducted|docked))/
  );
  const ownClause = clauses.find((part) => part.startsWith(team + ' '));
  if (clauses.length > 1 && ownClause) text = ownClause;
  if (/deducted.*(?:start of the following season|event the previous season)/i.test(text)) return 0;
  const applied = text.match(/deduction (?:was|were) applied (?:during|in) the (\d{4})/i);
  if (season && applied && applied[1] !== season) return 0;
  // The published total takes precedence over a narrative breakdown.
  const totalMatch = new RegExp('deducted a total of ' + points, 'i').exec(text);
  if (totalMatch) return numeric(totalMatch[1]);
  const [summary, breakdown] = text.split(/\boriginally deducted/i);
  if (breakdown && summary.match(penalty)) text = summary;

  let total = 0;
  let end = 0;
  let previous = 0;
  for (const match of text.matchAll(penalty)) {
    if (/^\s+suspended\b/i.test(text.slice(match.index + match[0].length))) continue;
    const appeal = reduced.exec(text.slice(end, match.index));
    if (previous && appeal) total += numeric(appeal[1]) - previous;
    previous = numeric(match[1] || match[2] || match[3]);
    total += previous;
    end = match.index + match[0].length;
  }
  const appeal = reduced.exec(text.slice(end));
  return previous && appeal ? total - previous + numeric(appeal[1]) : total;
}

export function appendRowDeduction($, row, standing) {
  const { team, notes, played, won, drawn, points } = standing;
  // V1 keeps the printed outcome first. Append only a normalized net penalty,
  // separated by "; ". Never carry the penalty through a shared outcome rowspan.
  if (netDeduction(notes || '')) return notes;
  const targets = new Set();
  row.find('sup a[href*="#cite_note"]').each((_, el) => {
    targets.add($(el).attr('href').split('#').pop());
  });
  if (!targets.size) return notes;
  const season = $('title')
    .first()
    .text()
    .match(/\b(\d{4})[–-]/)?.[1];
  const linkedNotes = [];
  let total = 0;
  for (const id of targets) {
    // MediaWiki ids can include periods and colons. Escape the fragment
    // before querying the document and ignore bibliographic citations.
    const reference = $('#' + id.replace(/[^a-zA-Z0-9_-]/g, (ch) => '\\' + ch));
    const body = reference.find('.reference-text, .mw-reference-text').first().clone();
    body.find('cite, sup').remove();
    const text = body.text().replace(/\s+/g, ' ').trim();
    const amount = netDeduction(text, team, season);
    if (amount) {
      total += amount;
      linkedNotes.push(text);
    }
  }
  if (!total) return notes;
  // During the change to three points per win, divisions switched in different
  // years and some distinguished home and away wins. Only flag a mismatch
  // here if the row falls outside every applicable scoring rate.
  if (season && played > 0 && [won, drawn, points].every(Number.isFinite)) {
    const unadjusted = points + total;
    const minimum = (Number(season) > 1985 ? 3 : 2) * won + drawn;
    const maximum = (Number(season) < 1973 ? 2 : 3) * won + drawn;
    if (unadjusted < minimum || unadjusted > maximum) {
      // Preserve the evidence when the penalty explains only part of the gap (#162).
      return [notes, ...linkedNotes].filter(Boolean).join('; ');
    }
  }
  const deduction = total + ' point' + (total === 1 ? '' : 's') + ' deducted';
  return notes ? notes + '; ' + deduction : deduction;
}
