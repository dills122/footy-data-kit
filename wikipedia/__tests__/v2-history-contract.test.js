import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const fixture = (name) => read(`./fixtures/v2-contract/${name}.json`);
const rows = fixture('rows');
const stoke = fixture('stoke');
const { clubs } = read('../../data/club-metadata.json');
const evidence = read('../../data/club-history-evidence.json')['stoke-city'];

test('Stoke gains one cited liquidation alongside one corroborated resignation', () => {
  const { v1, v2 } = stoke;
  const { clubId, status, history } = clubs['stoke city'];
  expect(v1).toEqual({ clubId, status, history });
  expect(v2).toEqual({
    ...v1,
    history: {
      ...v1.history,
      lifecycleEvents: [
        {
          ...v1.history.lifecycleEvents[0],
          basis: 'table-and-curated',
          sourceRefs: [...v1.history.lifecycleEvents[0].sourceRefs, ...evidence[0].sourceRefs],
        },
        { ...evidence[1], basis: 'curated', subject: 'old-club' },
      ],
    },
  });
  expect(rows.find(({ v2: after }) => after.row.clubId === v2.clubId)).toMatchObject({
    season: 1907,
    v2: { row: { team: 'Stoke', notes: 'Resigned from the league', outcomeStatus: 'resigned' } },
  });
  for (const gap of v2.history.absenceExplanations) {
    expect(
      v2.history.lifecycleEvents.filter(
        ({ season }) => season >= gap.fromSeason && season <= gap.toSeason
      )
    ).toEqual([]);
  }
});
