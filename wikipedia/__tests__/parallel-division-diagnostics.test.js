import { createSchemaValidator } from '../data/verify-json-schemas.ts';
import { diffFootballData } from '../data/compare-football-data.js';

const division = (team) => ({
  season: 1922,
  promoted: [team],
  relegated: [],
  table: [
    {
      pos: 1,
      team,
      played: 38,
      won: 24,
      drawn: 3,
      lost: 11,
      goalsFor: 61,
      goalsAgainst: 41,
      goalDifference: 20,
      goalAverage: 1.488,
      points: 51,
      notes: null,
      wasPromoted: true,
      wasRelegated: false,
      isExpansionTeam: false,
      wasReElected: false,
      wasReprieved: false,
      outcomeStatus: null,
    },
  ],
});

function regionalDataset() {
  return {
    seasons: {
      1922: {
        seasonInfo: { season: 1922, table: [], promoted: [], relegated: [] },
        tier3: {
          season: 1922,
          promoted: [],
          relegated: [],
          table: [],
          divisions: [division('Nelson'), division('Bristol City')],
        },
      },
    },
  };
}

test('a points correction in a parallel division is a stat change within the existing tier', () => {
  const before = regionalDataset();
  const after = regionalDataset();
  after.seasons[1922].tier3.divisions[1].table[0].points = 59;
  const diff = diffFootballData(before, after);
  expect(diff.changedSeasons).toMatchObject([
    {
      season: '1922',
      addedTiers: [],
      removedTiers: [],
      changedTiers: [
        {
          tierKey: 'tier3',
          beforeRowCount: 2,
          afterRowCount: 2,
          addedTeams: [],
          removedTeams: [],
          positionChanges: [],
          statChanges: [{ team: 'Bristol City', fields: ['points'] }],
        },
      ],
    },
  ]);
});

test('schema diagnostics locate a malformed row in the second regional division', () => {
  const validator = createSchemaValidator();
  const dataset = regionalDataset();
  const schema = 'football-data.schema.json';
  expect(validator.validate(schema, dataset).errors).toEqual([]);
  dataset.seasons[1922].tier3.divisions[1].table[0].points = '59';
  expect(validator.validate(schema, dataset)).toMatchObject({
    valid: false,
    errors: expect.arrayContaining([
      expect.objectContaining({
        instancePath: '/seasons/1922/tier3/divisions/1/table/0/points',
        keyword: 'type',
      }),
    ]),
  });
});
