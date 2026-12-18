// @ts-check
/**
 * @typedef {import('./config.model.ts').TestPages} TestPages
 */

//NOTE: Can only run the promotion/build parser till the 1991-92 season,

// Manual configuration describing a handful of historical Wikipedia seasons
// so that integration tests can assert we parsed key promotion/relegation data
// correctly. See `config.model.ts` for the shape of each entry.
export const testPages = /** @type {TestPages} */ ([
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1888%E2%80%9389_in_English_football',
    },
    season: '1888',
    source: 'overview',
    tests: {
      promoted: [],
      relegated: [],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Preston North End',
            wasPromoted: false,
            wasRelegated: false,
            points: 40,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1889%E2%80%9390_in_English_football',
    },
    season: '1889',
    source: 'overview',
    tests: {
      promoted: [],
      relegated: ['Stoke'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Preston North End',
            wasPromoted: false,
            wasRelegated: false,
            points: 33,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Stoke',
            wasPromoted: false,
            wasRelegated: true,
            points: 10,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1890%E2%80%9391_in_English_football',
    },
    season: '1890',
    source: 'overview',
    tests: {
      promoted: ['Stoke', 'Darwen'],
      relegated: [],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Everton',
            wasPromoted: false,
            wasRelegated: false,
            points: 29,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Stoke',
            wasPromoted: true,
            wasRelegated: false,
            points: 33,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Darwen',
            wasPromoted: true,
            wasRelegated: false,
            points: 23,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1891%E2%80%9392_in_English_football',
    },
    season: '1891',
    source: 'overview',
    tests: {
      promoted: ['Nottingham Forest', 'Newton Heath', 'The Wednesday'],
      relegated: ['Darwen'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Sunderland',
            wasPromoted: false,
            wasRelegated: false,
            points: 42,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Darwen',
            wasPromoted: false,
            wasRelegated: true,
            points: 11,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Nottingham Forest',
            wasPromoted: true,
            wasRelegated: false,
            points: 33,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1892%E2%80%9393_in_English_football',
    },
    season: '1892',
    source: 'overview',
    coverage: ['early-second-division', 'test-match-era', 'early-club-resignation'],
    tests: {
      promoted: ['Sheffield United', 'Darwen'],
      relegated: ['Notts County'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Sunderland',
            wasPromoted: false,
            wasRelegated: false,
            points: 48,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Accrington',
            wasPromoted: false,
            wasRelegated: false,
            outcomeStatus: 'resigned',
            points: 23,
            notes: 'Resigned from league after test matches',
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Sheffield United',
            wasPromoted: true,
            wasRelegated: false,
            points: 35,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Darwen',
            wasPromoted: true,
            wasRelegated: false,
            points: 30,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Walsall Town Swifts',
            wasPromoted: false,
            wasRelegated: false,
            wasReElected: true,
            points: 13,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier2',
          data: {
            title: 'Second Division',
            leagueId: 'Second_Division',
            leagueLevel: 2,
            structure: 'single-league',
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1898-99_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1898%E2%80%9399_in_English_football',
    },
    season: '1898',
    source: 'both',
    tests: {
      promoted: ['Manchester City', 'Glossop North End'],
      relegated: ['Bolton Wanderers', 'The Wednesday'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Aston Villa',
            wasPromoted: false,
            wasRelegated: false,
            points: 45,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'The Wednesday',
            wasPromoted: false,
            wasRelegated: true,
            points: 24,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Manchester City',
            wasPromoted: true,
            wasRelegated: false,
            points: 52,
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1905-06_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1905%E2%80%9306_in_English_football',
    },
    season: '1905',
    source: 'both',
    tests: {
      promoted: ['Bristol City', 'Manchester United'],
      relegated: ['Nottingham Forest', 'Wolverhampton Wanderers'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 51,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Wolverhampton Wanderers',
            wasPromoted: false,
            wasRelegated: true,
            points: 23,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Bristol City',
            wasPromoted: true,
            wasRelegated: false,
            points: 66,
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1919-20_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1919%E2%80%9320_in_English_football',
    },
    season: '1919',
    source: 'both',
    tests: {
      promoted: ['Tottenham Hotspur', 'Huddersfield Town'],
      relegated: ['Notts County', 'The Wednesday'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Tottenham Hotspur',
            wasPromoted: true,
            points: 70,
            won: 32,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Birmingham',
            wasPromoted: false,
            points: 56,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1920%E2%80%9321_in_English_football',
    },
    season: '1920',
    source: 'overview',
    coverage: ['first-third-division', 'single-national-third-division'],
    tests: {
      promoted: ['Birmingham', 'Cardiff City'],
      relegated: ['Derby County', 'Bradford (Park Avenue)'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Burnley',
            wasPromoted: false,
            wasRelegated: false,
            points: 59,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Bradford (Park Avenue)',
            wasPromoted: false,
            wasRelegated: true,
            points: 24,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Birmingham',
            wasPromoted: true,
            wasRelegated: false,
            points: 58,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Stockport County',
            wasPromoted: false,
            wasRelegated: true,
            points: 30,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Crystal Palace',
            wasPromoted: true,
            wasRelegated: false,
            points: 59,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Gillingham',
            wasPromoted: false,
            wasRelegated: false,
            wasReElected: true,
            points: 28,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier3',
          data: {
            title: 'Third Division',
            leagueId: 'Third_Division',
            leagueLevel: 3,
            structure: 'single-league',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1915%E2%80%9316_in_English_football',
    },
    season: '1915',
    source: 'overview',
    tests: {
      promoted: [],
      relegated: [],
      seasonInfo: {
        competitionStatus: 'wartime-special',
        warSuspensionLabel: 'ww1',
        officialLeagueTables: false,
        officialCompetitionsSuspended: true,
        tableCount: 0,
      },
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1925-26_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1925%E2%80%9326_in_English_football',
    },
    season: '1925',
    source: 'both',
    tests: {
      promoted: ['The Wednesday', 'Derby County'],
      relegated: ['Manchester City', 'Notts County'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Huddersfield Town',
            wasPromoted: false,
            wasRelegated: false,
            points: 57,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Notts County',
            wasPromoted: false,
            wasRelegated: true,
            points: 33,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'The Wednesday',
            wasPromoted: true,
            wasRelegated: false,
            points: 60,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1938%E2%80%9339_in_English_football',
    },
    season: '1938',
    source: 'overview',
    tests: {
      promoted: ['Blackburn Rovers', 'Sheffield United'],
      relegated: ['Birmingham', 'Leicester City'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Everton',
            wasPromoted: false,
            wasRelegated: false,
            points: 59,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Leicester City',
            wasPromoted: false,
            wasRelegated: true,
            points: 29,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Blackburn Rovers',
            wasPromoted: true,
            wasRelegated: false,
            points: 55,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1939%E2%80%9340_in_English_football',
    },
    season: '1939',
    source: 'overview',
    tests: {
      promoted: [],
      relegated: [],
      seasonInfo: {
        competitionStatus: 'abandoned-season',
        officialLeagueTables: false,
        officialCompetitionsAbandoned: true,
        tableCount: 0,
      },
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1946%E2%80%9347_in_English_football',
    },
    season: '1946',
    source: 'overview',
    tests: {
      promoted: ['Manchester City', 'Burnley'],
      relegated: ['Brentford', 'Leeds United'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 57,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Manchester City',
            wasPromoted: true,
            points: 62,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1945%E2%80%9346_in_English_football',
    },
    season: '1945',
    source: 'overview',
    tests: {
      promoted: [],
      relegated: [],
      seasonInfo: {
        competitionStatus: 'regional-bridge-season',
        warSuspensionLabel: 'ww2',
        officialLeagueTables: false,
        regionalBridgeSeason: true,
        promotionRelegationApplies: false,
        tableCount: 0,
      },
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1947%E2%80%9348_in_English_football',
    },
    season: '1947',
    source: 'overview',
    tests: {
      promoted: ['Birmingham City', 'Newcastle United'],
      relegated: ['Blackburn Rovers', 'Grimsby Town'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Arsenal',
            wasPromoted: false,
            wasRelegated: false,
            points: 59,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Birmingham City',
            wasPromoted: true,
            points: 59,
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1950-51_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1950%E2%80%9351_in_English_football',
    },
    season: '1950',
    source: 'both',
    tests: {
      promoted: ['Preston North End', 'Manchester City'],
      relegated: ['Sheffield Wednesday', 'Everton'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Preston North End',
            wasPromoted: true,
            points: 57,
            won: 26,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Everton',
            wasRelegated: true,
            points: 32,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1955%E2%80%9356_in_English_football',
    },
    season: '1955',
    source: 'overview',
    tests: {
      promoted: ['Sheffield Wednesday', 'Leeds United'],
      relegated: ['Huddersfield Town', 'Sheffield United'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester United',
            wasPromoted: false,
            wasRelegated: false,
            points: 60,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Sheffield Wednesday',
            wasPromoted: true,
            points: 55,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1957%E2%80%9358_in_English_football',
    },
    season: '1957',
    source: 'overview',
    tests: {
      promoted: ['West Ham United', 'Blackburn Rovers'],
      relegated: ['Sunderland', 'Sheffield Wednesday'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Wolverhampton Wanderers',
            wasPromoted: false,
            wasRelegated: false,
            points: 64,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'West Ham United',
            wasPromoted: true,
            points: 57,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Scunthorpe & Lindsey United',
            wasPromoted: true,
            points: 66,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Brighton & Hove Albion',
            wasPromoted: true,
            points: 60,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier3',
          data: {
            structure: 'parallel-leagues',
            parallelGroup: 'third-division-north-south',
            divisionCount: 2,
            leagueLevel: 3,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1958%E2%80%9359_in_English_football',
    },
    season: '1958',
    source: 'overview',
    coverage: ['post-north-south-restructure', 'national-fourth-division'],
    tests: {
      promoted: ['Sheffield Wednesday', 'Fulham'],
      relegated: ['Aston Villa', 'Portsmouth'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Wolverhampton Wanderers',
            wasPromoted: false,
            wasRelegated: false,
            points: 61,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Sheffield Wednesday',
            wasPromoted: true,
            points: 62,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Port Vale',
            wasPromoted: true,
            wasRelegated: false,
            points: 64,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Shrewsbury Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 58,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Southport',
            wasPromoted: false,
            wasRelegated: false,
            wasReElected: true,
            points: 26,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier4',
          data: {
            title: 'Fourth Division',
            leagueId: 'Fourth_Division',
            leagueLevel: 4,
            structure: 'single-league',
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1967-68_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1967%E2%80%9368_in_English_football',
    },
    season: '1967',
    source: 'both',
    tests: {
      promoted: ['Ipswich Town', 'Queens Park Rangers'],
      relegated: ['Sheffield United', 'Fulham'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Ipswich Town',
            wasPromoted: true,
            won: 22,
            points: 59,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Sheffield United',
            wasRelegated: true,
            points: 32,
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1979-80_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1979%E2%80%9380_in_English_football',
    },
    season: '1979',
    source: 'both',
    tests: {
      promoted: ['Leicester City', 'Sunderland', 'Birmingham City'],
      relegated: ['Bristol City', 'Derby County', 'Bolton Wanderers'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 60,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Bolton Wanderers',
            wasPromoted: false,
            wasRelegated: true,
            points: 25,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Leicester City',
            wasPromoted: true,
            wasRelegated: false,
            points: 55,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1970%E2%80%9371_in_English_football',
    },
    season: '1970',
    source: 'overview',
    tests: {
      promoted: ['Leicester City', 'Sheffield United'],
      relegated: ['Burnley', 'Blackpool'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Arsenal',
            wasPromoted: false,
            wasRelegated: false,
            points: 65,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Leicester City',
            wasPromoted: true,
            points: 59,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1984%E2%80%9385_in_English_football',
    },
    season: '1984',
    source: 'overview',
    tests: {
      promoted: ['Oxford United', 'Birmingham City', 'Manchester City'],
      relegated: ['Norwich City', 'Sunderland', 'Stoke City'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Everton',
            wasPromoted: false,
            wasRelegated: false,
            points: 90,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Stoke City',
            wasPromoted: false,
            wasRelegated: true,
            points: 17,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Oxford United',
            wasPromoted: true,
            wasRelegated: false,
            points: 84,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier1',
          data: {
            title: 'First Division',
            leagueId: 'First_Division',
            leagueLevel: 1,
            tableCount: 4,
          },
        },
        {
          tier: 'tier4',
          data: {
            title: 'Fourth Division',
            leagueId: 'Fourth_Division',
            leagueLevel: 4,
            tableCount: 4,
          },
        },
      ],
    },
  },
  {
    urls: {
      promotion: 'https://en.wikipedia.org/wiki/1986-87_Football_League',
      overview: 'https://en.wikipedia.org/wiki/1986%E2%80%9387_in_English_football',
    },
    season: '1986',
    source: 'both',
    tests: {
      promoted: ['Derby County', 'Portsmouth'],
      relegated: ['Leicester City', 'Manchester City', 'Aston Villa'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Everton',
            wasPromoted: false,
            wasRelegated: false,
            points: 86,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Aston Villa',
            wasPromoted: false,
            wasRelegated: true,
            points: 36,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Derby County',
            wasPromoted: true,
            wasRelegated: false,
            points: 84,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1987%E2%80%9388_in_English_football',
    },
    season: '1987',
    source: 'overview',
    tests: {
      promoted: ['Millwall', 'Aston Villa', 'Middlesbrough'],
      relegated: ['Chelsea', 'Portsmouth', 'Watford', 'Oxford United'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 90,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Millwall',
            wasPromoted: true,
            points: 82,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Wolverhampton Wanderers',
            wasPromoted: true,
            points: 90,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1989%E2%80%9390_in_English_football',
    },
    season: '1989',
    source: 'overview',
    tests: {
      promoted: ['Leeds United', 'Sheffield United', 'Sunderland'],
      relegated: ['Sheffield Wednesday', 'Charlton Athletic', 'Millwall'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 79,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Leeds United',
            wasPromoted: true,
            points: 85,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Swindon Town',
            wasPromoted: false,
            points: 74,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Sunderland',
            wasPromoted: true,
            points: 74,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1992%E2%80%9393_in_English_football',
    },
    season: '1992',
    source: 'overview',
    tests: {
      promoted: ['Newcastle United', 'West Ham United', 'Swindon Town'],
      relegated: ['Crystal Palace', 'Middlesbrough', 'Nottingham Forest'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester United',
            wasPromoted: false,
            wasRelegated: false,
            points: 84,
            goalDifference: 36,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Newcastle United',
            wasPromoted: true,
            points: 96,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1993%E2%80%9394_in_English_football',
    },
    season: '1993',
    source: 'overview',
    tests: {
      promoted: ['Leicester City', 'Crystal Palace', 'Nottingham Forest'],
      relegated: ['Swindon Town', 'Sheffield United', 'Oldham Athletic'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Leeds United',
            wasPromoted: false,
            points: 70,
            won: 18,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Oldham Athletic',
            wasPromoted: false,
            wasRelegated: true,
            points: 40,
            won: 9,
            goalDifference: -26,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Grimsby Town',
            wasPromoted: false,
            wasRelegated: false,
            points: 59,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2003%E2%80%9304_in_English_football',
    },
    season: '2003',
    source: 'overview',
    tests: {
      promoted: ['Norwich City', 'West Bromwich Albion', 'Crystal Palace'],
      relegated: ['Leicester City', 'Leeds United', 'Wolverhampton Wanderers'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Sunderland',
            wasPromoted: false,
            points: 79,
            goalsFor: 62,
            goalDifference: 17,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Fulham',
            wasRelegated: false,
            wasPromoted: false,
            lost: 14,
            points: 52,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Chelsea',
            wasRelegated: false,
            wasPromoted: false,
            won: 24,
            points: 79,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2005%E2%80%9306_in_English_football',
    },
    season: '2005',
    source: 'overview',
    tests: {
      promoted: ['Reading', 'Sheffield United', 'Watford'],
      relegated: ['Sunderland', 'West Bromwich Albion', 'Birmingham City'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Watford',
            wasPromoted: true,
            points: 81,
            won: 22,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Manchester United',
            wasRelegated: false,
            wasPromoted: false,
            points: 83,
            goalDifference: 38,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Sunderland',
            wasRelegated: true,
            wasPromoted: false,
            points: 15,
            goalDifference: -43,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2010%E2%80%9311_in_English_football',
    },
    season: '2010',
    source: 'overview',
    tests: {
      promoted: ['Queens Park Rangers', 'Norwich City', 'Swansea City'],
      relegated: ['Blackpool', 'West Ham United', 'Birmingham City'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Cardiff City',
            wasPromoted: false,
            points: 80,
            won: 23,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Manchester United',
            wasRelegated: false,
            wasPromoted: false,
            points: 80,
            goalDifference: 41,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2013%E2%80%9314_in_English_football',
    },
    season: '2013',
    source: 'overview',
    tests: {
      promoted: ['Burnley', 'Leicester City', 'Queens Park Rangers'],
      relegated: ['Cardiff City', 'Fulham', 'Norwich City'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester City',
            wasPromoted: false,
            wasRelegated: false,
            points: 86,
            goalDifference: 65,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Cardiff City',
            wasPromoted: false,
            wasRelegated: true,
            points: 30,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Leicester City',
            wasPromoted: true,
            wasRelegated: false,
            points: 102,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Derby County',
            wasPromoted: false,
            points: 85,
            won: 25,
            drawn: 10,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Reading',
            wasPromoted: false,
            points: 71,
            won: 19,
            drawn: 14,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2016%E2%80%9317_in_English_football',
    },
    season: '2016',
    source: 'overview',
    tests: {
      promoted: ['Newcastle United', 'Brighton & Hove Albion', 'Huddersfield Town'],
      relegated: ['Hull City', 'Middlesbrough', 'Sunderland'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Chelsea',
            wasPromoted: false,
            wasRelegated: false,
            points: 93,
            goalDifference: 52,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Lincoln City',
            wasPromoted: true,
            points: 99,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'North Ferriby United',
            wasPromoted: false,
            wasRelegated: true,
            points: 39,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier5',
          data: {
            title: 'National League Top Division',
            leagueId: 'National_League_Top_Division',
            leagueLevel: 5,
          },
          savedData: {
            title: 'National League',
            leagueId: 'League_table',
            leagueLevel: 5,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2018%E2%80%9319_in_English_football',
    },
    season: '2018',
    source: 'overview',
    tests: {
      promoted: ['Norwich City', 'Sheffield United', 'Aston Villa'],
      relegated: ['Cardiff City', 'Fulham', 'Huddersfield Town'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester City',
            wasPromoted: false,
            wasRelegated: false,
            points: 98,
            goalDifference: 72,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Huddersfield Town',
            wasPromoted: false,
            wasRelegated: true,
            points: 16,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Norwich City',
            wasPromoted: true,
            wasRelegated: false,
            points: 94,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Leyton Orient',
            wasPromoted: true,
            wasRelegated: false,
            points: 89,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Maidstone United',
            wasPromoted: false,
            wasRelegated: true,
            points: 34,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier5',
          data: {
            title: 'National League Top Division',
            leagueId: 'National_League_Top_Division',
            leagueLevel: 5,
          },
          savedData: {
            title: 'National League',
            leagueId: 'League_table',
            leagueLevel: 5,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1921%E2%80%9322_in_English_football',
    },
    season: '1921',
    source: 'overview',
    coverage: ['split-third-division', 'parallel-level-three'],
    tests: {
      promoted: ['Nottingham Forest', 'Stoke'],
      relegated: ['Bradford City', 'Manchester United'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Liverpool',
            wasPromoted: false,
            wasRelegated: false,
            points: 57,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Nottingham Forest',
            wasPromoted: true,
            wasRelegated: false,
            points: 56,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Stockport County',
            wasPromoted: true,
            wasRelegated: false,
            points: 56,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Southampton',
            wasPromoted: true,
            wasRelegated: false,
            points: 61,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier3',
          data: {
            structure: 'parallel-leagues',
            parallelGroup: 'third-division-north-south',
            divisionCount: 2,
            leagueLevel: 3,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1923%E2%80%9324_in_English_football',
    },
    season: '1923',
    source: 'overview',
    coverage: ['split-third-division', 'parallel-level-three'],
    tests: {
      promoted: ['Bury', 'Leeds United'],
      relegated: ['Chelsea', 'Middlesbrough'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Leeds United',
            wasPromoted: true,
            wasRelegated: false,
            points: 54,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Wolverhampton Wanderers',
            wasPromoted: true,
            wasRelegated: false,
            points: 63,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Portsmouth',
            wasPromoted: true,
            wasRelegated: false,
            points: 59,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1930%E2%80%9331_in_English_football',
    },
    season: '1930',
    source: 'overview',
    coverage: ['split-third-division', 'failed-re-election', 'non-league-demotion'],
    tests: {
      promoted: ['Everton', 'West Bromwich Albion'],
      relegated: ['Leeds United', 'Manchester United'],
      tableEntries: [
        {
          tier: 'tier3',
          data: {
            team: 'Nelson',
            wasPromoted: false,
            wasRelegated: true,
            points: 19,
            notes: 'Failed re-election and demoted',
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Newport County',
            wasPromoted: false,
            wasRelegated: true,
            points: 28,
            notes: 'Failed re-election and demoted to the Southern League',
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Norwich City',
            wasPromoted: false,
            wasRelegated: false,
            points: 28,
            notes: 'Re-elected',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1951%E2%80%9352_in_English_football',
    },
    season: '1951',
    source: 'overview',
    coverage: ['split-third-division', 'twenty-four-team-lower-division'],
    tests: {
      promoted: ['Cardiff City', 'Sheffield Wednesday'],
      relegated: ['Huddersfield Town', 'Fulham'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Cardiff City',
            wasPromoted: true,
            wasRelegated: false,
            points: 51,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Lincoln City',
            wasPromoted: true,
            wasRelegated: false,
            points: 69,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Plymouth Argyle',
            wasPromoted: true,
            wasRelegated: false,
            points: 66,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1991%E2%80%9392_in_English_football',
    },
    season: '1991',
    source: 'overview',
    coverage: ['pre-premier-league-transition', 'folded-club-row', 'restructure-boundary'],
    tests: {
      promoted: ['Blackburn Rovers', 'Ipswich Town', 'Middlesbrough'],
      relegated: ['Luton Town', 'Notts County', 'West Ham United'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Ipswich Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 84,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Burnley',
            wasPromoted: true,
            wasRelegated: false,
            points: 83,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Aldershot',
            wasPromoted: false,
            wasRelegated: false,
            points: 0,
            notes: 'Club folded',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1994%E2%80%9395_in_English_football',
    },
    season: '1994',
    source: 'overview',
    coverage: ['premier-league-era', 'four-down-top-flight', 'reprieved-relegation'],
    tests: {
      promoted: ['Middlesbrough', 'Bolton Wanderers'],
      relegated: ['Crystal Palace', 'Norwich City', 'Leicester City', 'Ipswich Town'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Ipswich Town',
            wasPromoted: false,
            wasRelegated: true,
            points: 27,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Middlesbrough',
            wasPromoted: true,
            wasRelegated: false,
            points: 82,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Exeter City',
            wasPromoted: false,
            wasRelegated: true,
            points: 34,
            notes: 'Reprieved from relegation',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/1995%E2%80%9396_in_English_football',
    },
    season: '1995',
    source: 'overview',
    coverage: [
      'twenty-team-premier-league',
      'post-premier-league-renaming',
      'reprieved-relegation',
    ],
    tests: {
      promoted: ['Sunderland', 'Derby County', 'Leicester City'],
      relegated: ['Manchester City', 'Queens Park Rangers', 'Bolton Wanderers'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester United',
            wasPromoted: false,
            wasRelegated: false,
            points: 82,
          },
        },
        {
          tier: 'tier1',
          data: {
            team: 'Bolton Wanderers',
            wasPromoted: false,
            wasRelegated: true,
            points: 29,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Sunderland',
            wasPromoted: true,
            wasRelegated: false,
            points: 83,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Preston North End',
            wasPromoted: true,
            wasRelegated: false,
            points: 86,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Torquay United',
            wasPromoted: false,
            wasRelegated: true,
            wasReprieved: true,
            outcomeStatus: 'reprieved',
            points: 29,
            notes: 'Reprived from relegation',
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier1',
          data: {
            title: 'Premiership',
            leagueId: 'Premiership_2',
            leagueLevel: 1,
            structure: 'single-league',
          },
        },
        {
          tier: 'tier4',
          data: {
            title: 'Division Three',
            leagueId: 'Division_Three_2',
            leagueLevel: 4,
            structure: 'single-league',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2004%E2%80%9305_in_English_football',
    },
    season: '2004',
    source: 'overview',
    coverage: ['efl-rebrand', 'championship-league-one-league-two'],
    tests: {
      promoted: ['West Ham United', 'Wigan Athletic', 'Sunderland'],
      relegated: ['Crystal Palace', 'Norwich City', 'Southampton'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Sunderland',
            wasPromoted: true,
            wasRelegated: false,
            points: 94,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Luton Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 98,
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Yeovil Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 83,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier2',
          data: {
            title: 'Football League Championship',
            leagueId: 'Football_League_Championship',
            leagueLevel: 2,
          },
        },
        {
          tier: 'tier3',
          data: {
            title: 'Football League One',
            leagueId: 'Football_League_One',
            leagueLevel: 3,
          },
        },
        {
          tier: 'tier4',
          data: {
            title: 'Football League Two',
            leagueId: 'Football_League_Two',
            leagueLevel: 4,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2019%E2%80%9320_in_English_football',
    },
    season: '2019',
    source: 'overview',
    coverage: ['covid-ppg', 'club-expulsion', 'points-deduction', 'tier5-national-league'],
    tests: {
      promoted: ['Leeds United', 'Fulham', 'West Bromwich Albion'],
      relegated: ['Bournemouth', 'Watford', 'Norwich City'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Leeds United',
            wasPromoted: true,
            wasRelegated: false,
            points: 93,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Bury',
            wasPromoted: false,
            wasRelegated: false,
            outcomeStatus: 'expelled',
            points: -12,
            notes: 'Club expelled; 12 points deducted',
          },
        },
        {
          tier: 'tier4',
          data: {
            team: 'Macclesfield Town',
            wasPromoted: false,
            wasRelegated: true,
            outcomeStatus: 'relegated-after-points-deduction',
            points: 19,
            notes: 'Relegation to the National League; 17 points deducted',
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Barrow',
            wasPromoted: true,
            wasRelegated: false,
            points: 70,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2020%E2%80%9321_in_English_football',
    },
    season: '2020',
    source: 'overview',
    coverage: ['pandemic-era', 'tier5-national-league', 'reprieved-relegation', 'folded-club-row'],
    tests: {
      promoted: ['Norwich City', 'Watford', 'Brentford'],
      relegated: ['Fulham', 'West Bromwich Albion', 'Sheffield United'],
      tableEntries: [
        {
          tier: 'tier1',
          data: {
            team: 'Manchester City',
            wasPromoted: false,
            wasRelegated: false,
            points: 86,
          },
        },
        {
          tier: 'tier2',
          data: {
            team: 'Norwich City',
            wasPromoted: true,
            wasRelegated: false,
            points: 97,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Sutton United',
            wasPromoted: true,
            wasRelegated: false,
            points: 84,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Barnet',
            wasPromoted: false,
            wasRelegated: true,
            wasReprieved: true,
            outcomeStatus: 'reprieved',
            points: 31,
            notes: 'Reprieved from relegation',
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Dover Athletic',
            wasPromoted: false,
            wasRelegated: false,
            points: 0,
            notes: 'Results expunged',
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Macclesfield Town',
            wasPromoted: false,
            wasRelegated: false,
            outcomeStatus: 'expelled-and-folded',
            points: 0,
            notes: 'Club expelled and folded',
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2021%E2%80%9322_in_English_football',
    },
    season: '2021',
    source: 'overview',
    coverage: ['modern-level-six', 'tier5-national-league', 'parallel-national-league-north-south'],
    tests: {
      promoted: ['Fulham', 'Bournemouth', 'Nottingham Forest'],
      relegated: ['Burnley', 'Watford', 'Norwich City'],
      tableEntries: [
        {
          tier: 'tier5',
          data: {
            team: 'Stockport County',
            wasPromoted: true,
            wasRelegated: false,
            points: 94,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Gateshead',
            wasPromoted: true,
            wasRelegated: false,
            points: 94,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Maidstone United',
            wasPromoted: true,
            wasRelegated: false,
            points: 87,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2022%E2%80%9323_in_English_football',
    },
    season: '2022',
    source: 'overview',
    coverage: ['modern-level-six', 'tier5-national-league', 'parallel-national-league-north-south'],
    tests: {
      promoted: ['Luton Town', 'Burnley', 'Sheffield United'],
      relegated: ['Leicester City', 'Leeds United', 'Southampton'],
      tableEntries: [
        {
          tier: 'tier5',
          data: {
            team: 'Wrexham',
            wasPromoted: true,
            wasRelegated: false,
            points: 111,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'AFC Fylde',
            wasPromoted: true,
            wasRelegated: false,
            points: 95,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Ebbsfleet United',
            wasPromoted: true,
            wasRelegated: false,
            points: 103,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Bradford (Park Avenue)',
            wasPromoted: false,
            wasRelegated: true,
            points: 46,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier6',
          data: {
            structure: 'parallel-leagues',
            parallelGroup: 'national-league-north-south',
            divisionCount: 2,
            leagueLevel: 6,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2023%E2%80%9324_in_English_football',
    },
    season: '2023',
    source: 'overview',
    coverage: ['modern-level-six', 'tier5-national-league', 'parallel-national-league-north-south'],
    tests: {
      promoted: ['Leicester City', 'Ipswich Town', 'Southampton'],
      relegated: ['Luton Town', 'Burnley', 'Sheffield United'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Leicester City',
            wasPromoted: true,
            wasRelegated: false,
            points: 97,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Chesterfield',
            wasPromoted: true,
            wasRelegated: false,
            points: 98,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Oxford City',
            wasPromoted: false,
            wasRelegated: true,
            points: 33,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Tamworth',
            wasPromoted: true,
            wasRelegated: false,
            points: 96,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Boston United',
            wasPromoted: true,
            wasRelegated: false,
            points: 75,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Yeovil Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 95,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Dover Athletic',
            wasPromoted: false,
            wasRelegated: true,
            points: 27,
          },
        },
      ],
      tierMetadataEntries: [
        {
          tier: 'tier6',
          data: {
            structure: 'parallel-leagues',
            parallelGroup: 'national-league-north-south',
            divisionCount: 2,
            leagueLevel: 6,
          },
        },
      ],
    },
  },
  {
    urls: {
      overview: 'https://en.wikipedia.org/wiki/2024%E2%80%9325_in_English_football',
    },
    season: '2024',
    source: 'overview',
    coverage: ['latest-complete-season', 'modern-level-six', 'tier5-national-league'],
    tests: {
      promoted: ['Sunderland', 'Leeds United', 'Burnley'],
      relegated: ['Leicester City', 'Ipswich Town', 'Southampton'],
      tableEntries: [
        {
          tier: 'tier2',
          data: {
            team: 'Leeds United',
            wasPromoted: true,
            wasRelegated: false,
            points: 100,
          },
        },
        {
          tier: 'tier3',
          data: {
            team: 'Birmingham City',
            wasPromoted: true,
            wasRelegated: false,
            points: 111,
          },
        },
        {
          tier: 'tier5',
          data: {
            team: 'Barnet',
            wasPromoted: true,
            wasRelegated: false,
            points: 102,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Brackley Town',
            wasPromoted: true,
            wasRelegated: false,
            points: 92,
          },
        },
        {
          tier: 'tier6',
          data: {
            team: 'Truro City',
            wasPromoted: true,
            wasRelegated: false,
            points: 89,
          },
        },
      ],
    },
  },
]);

export default testPages;
