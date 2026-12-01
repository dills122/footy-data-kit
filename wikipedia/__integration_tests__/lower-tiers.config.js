// Tuples record the division key, row count, champion, points, bottom club and
// optional metadata. "national" identifies the single tier-five table.
export const lowerTierFixtures = [
  {
    year: 1979,
    tables: [
      ['national', 20, 'Altrincham', 56, 'Redditch United'],
      ['northern-premier', 22, 'Mossley', 65, 'Tamworth'],
      ['southern-midland', 22, 'Bridgend Town', 62, 'Corby Town'],
      ['southern-southern', 24, 'Dorchester Town', 62, 'Tonbridge Angels'],
      ['isthmian-premier', 22, 'Enfield', 84, 'Tilbury'],
    ],
    promoted: { 'southern-midland': [], 'southern-southern': [] },
    relegated: { 'southern-midland': [], 'southern-southern': [] },
    rows: [
      ['southern-midland', { team: 'Gloucester City', pos: 18, won: 10, drawn: 14, points: 32 }],
      [
        'southern-southern',
        { team: 'Dorchester Town', played: 46, won: 25, drawn: 12, lost: 9, goalDifference: 28 },
      ],
    ],
    // The saved dataset predates the parser fix; check the corrected notes on fresh builds.
    liveRows: [['southern-southern', { team: 'Dorchester Town', notes: null }]],
  },
  {
    year: 1980,
    tables: [
      ['national', 20, 'Altrincham', 54, 'Bangor City'],
      ['northern-premier', 22, 'Runcorn', 71, 'Tamworth'],
      ['southern-midland', 22, 'Alvechurch', 61, 'Milton Keynes City'],
      ['southern-southern', 24, 'Dartford', 66, 'Andover'],
      ['isthmian-premier', 22, 'Slough Town', 82, 'Woking'],
    ],
    promoted: { 'southern-midland': ['Trowbridge Town'], 'southern-southern': ['Dartford'] },
    relegated: { 'southern-midland': [], 'southern-southern': [] },
    rows: [['southern-midland', { team: 'Alvechurch', wasPromoted: false }]],
  },
  {
    year: 1981,
    tables: [
      ['national', 22, 'Runcorn', 93, 'AP Leamington'],
      ['northern-premier', 22, 'Bangor City', 62, 'Netherfield'],
      ['southern-midland', 22, 'Nuneaton Borough', 65, 'Redditch United'],
      ['southern-southern', 24, 'Wealdstone', 72, 'Thanet United'],
      ['isthmian-premier', 22, 'Leytonstone & Ilford', 83, 'Boreham Wood'],
    ],
    promoted: { 'southern-midland': ['Nuneaton Borough'], 'southern-southern': ['Wealdstone'] },
    rows: [
      [
        'southern-midland',
        { team: 'Bedford Town', pos: 15, wasRelegated: false, outcomeStatus: 'folded' },
      ],
      ['southern-midland', { team: 'Barry Town', pos: 9, wasRelegated: false }],
      ['southern-midland', { team: 'Merthyr Tydfil', pos: 11, wasRelegated: true }],
      ['southern-southern', { team: 'Chelmsford City', pos: 10, wasRelegated: false }],
      ['southern-southern', { team: 'Aylesbury United', pos: 11, wasRelegated: true }],
      ['southern-southern', { team: 'Thanet United', wasRelegated: true }],
    ],
  },
  {
    year: 1982,
    tables: [
      ['national', 22, 'Enfield', 84, 'Stafford Rangers'],
      ['northern-premier', 22, 'Gateshead', 100, 'Netherfield'],
      ['southern-premier', 20, 'AP Leamington', 79, 'Addlestone & Weybridge Town'],
      ['isthmian-premier', 22, 'Wycombe Wanderers', 85, 'Leatherhead'],
    ],
    promoted: { 'southern-premier': ['Kidderminster Harriers'] },
    rows: [
      ['southern-premier', { team: 'AP Leamington', wasPromoted: false }],
      [
        'southern-premier',
        { team: 'Kidderminster Harriers', pos: 2, played: 38, points: 76, wasPromoted: true },
      ],
      ['southern-premier', { team: 'Witney Town', pos: 12, won: 12, drawn: 13, points: 47 }],
    ],
  },
  {
    year: 1986,
    tables: [
      [
        'national',
        22,
        'Scarborough',
        91,
        'Gateshead',
        { title: 'Football Conference', seasonSlug: '1986–87_Football_Conference' },
      ],
      [
        'northern-premier',
        22,
        'Macclesfield Town',
        88,
        'Horwich RMI',
        { title: 'Northern Premier League', seasonSlug: '1986–87_Northern_Premier_League' },
      ],
      ['southern-premier', 22, 'Fisher Athletic', 86, 'Folkestone'],
      ['isthmian-premier', 22, 'Wycombe Wanderers', 101, 'Walthamstow Avenue'],
    ],
    promoted: {
      national: ['Scarborough'],
      'northern-premier': ['Macclesfield Town'],
      'southern-premier': ['Fisher Athletic'],
      'isthmian-premier': ['Wycombe Wanderers'],
    },
    relegated: {
      national: ['Nuneaton Borough', 'Frickley Athletic', 'Gateshead'],
      'northern-premier': [],
      'southern-premier': ['Salisbury', "King's Lynn", 'Dudley Town', 'Folkestone'],
      'isthmian-premier': ['Worthing', 'Walthamstow Avenue'],
    },
    rows: [
      [
        'national',
        {
          team: 'Scarborough',
          wasPromoted: true,
          notes: 'Promotion to the Football League Fourth Division',
        },
      ],
      [
        'national',
        { team: 'Nuneaton Borough', pos: 18, wasRelegated: true, outcomeStatus: 'demoted' },
      ],
      ['northern-premier', { team: 'Burton Albion', wasPromoted: false, wasRelegated: false }],
    ],
  },
  {
    year: 1987,
    tables: [
      [
        'national',
        22,
        'Lincoln City',
        82,
        'Dagenham',
        { title: 'Football Conference', seasonSlug: '1987–88_Football_Conference' },
      ],
      [
        'northern-premier',
        22,
        'Chorley',
        88,
        'Workington',
        {
          title: 'Northern Premier League Premier Division',
          seasonSlug: '1987–88_Northern_Premier_League',
        },
      ],
      ['southern-premier', 22, 'Aylesbury United', 89, 'Witney Town'],
      ['isthmian-premier', 22, 'Yeovil Town', 81, 'Basingstoke Town'],
    ],
    promoted: {
      national: ['Lincoln City'],
      'northern-premier': ['Chorley'],
      'southern-premier': ['Aylesbury United'],
      'isthmian-premier': ['Yeovil Town'],
    },
    relegated: {
      national: ['Bath City', 'Wealdstone', 'Dagenham'],
      'northern-premier': ['Workington'],
      'southern-premier': ['Chelmsford City', 'Willenhall Town', 'Nuneaton Borough', 'Witney Town'],
      'isthmian-premier': ['Hitchin Town', 'Basingstoke Town'],
    },
    rows: [
      [
        'national',
        {
          team: 'Lincoln City',
          wasPromoted: true,
          notes: 'Promotion to the Football League Fourth Division',
        },
      ],
      ['national', { team: 'Macclesfield Town' }],
      ['national', { team: 'Fisher Athletic' }],
      ['national', { team: 'Wycombe Wanderers' }],
      [
        'northern-premier',
        { team: 'Oswestry Town', pos: 21, wasRelegated: false, outcomeStatus: 'folded' },
      ],
      [
        'southern-premier',
        { team: 'Shepshed Charterhouse', wasPromoted: false, wasRelegated: false },
      ],
    ],
  },
  {
    year: 2003,
    compareConferenceIntake: true,
    tables: [
      ['national', 22, 'Chester City', 92, 'Northwich Victoria'],
      ['northern-premier', 23, 'Hucknall Town', 95, 'Wakefield & Emley'],
      ['southern-premier', 22, 'Crawley Town', 84, 'Grantham Town'],
      ['isthmian-premier', 24, 'Canvey Island', 104, 'Aylesbury United'],
    ],
    promoted: {
      national: ['Chester City', 'Shrewsbury Town'],
      'northern-premier': [],
      'southern-premier': ['Crawley Town'],
      'isthmian-premier': ['Canvey Island'],
    },
    rows: [
      ['national', { team: 'Northwich Victoria', wasReprieved: true, outcomeStatus: 'reprieved' }],
      ['northern-premier', { team: 'Hucknall Town', notes: 'Promotion to Conference North' }],
      ['southern-premier', { team: 'Weymouth', notes: 'Qualified for the Conference South' }],
      ['isthmian-premier', { team: 'Hendon', wasPromoted: false, outcomeStatus: null }],
    ],
  },
  {
    year: 2004,
    tables: [
      ['national', 22, 'Barnet', 86, 'Leigh RMI'],
      ['north', 22, 'Southport', 84, 'Bradford (Park Avenue)'],
      ['south', 22, 'Grays Athletic', 98, 'Redbridge'],
    ],
    promoted: {
      national: ['Barnet', 'Carlisle United'],
      north: ['Southport', 'Altrincham'],
      south: ['Grays Athletic'],
    },
    rows: [
      ['national', { team: 'Tamworth', pos: 15, won: 14, drawn: 11, points: 50 }],
      [
        'national',
        {
          team: 'Northwich Victoria',
          pos: 19,
          won: 14,
          drawn: 10,
          points: 42,
          wasRelegated: true,
          outcomeStatus: 'demoted',
        },
      ],
      ['north', { team: 'Worksop Town', pos: 17, won: 16, drawn: 12, points: 50 }],
      [
        'south',
        { team: 'Hornchurch', pos: 17, won: 17, drawn: 10, points: 51, outcomeStatus: 'folded' },
      ],
      ['south', { team: 'Margate', pos: 21, points: 34, wasRelegated: true }],
      ['national', { team: 'Crawley Town' }],
      ['national', { team: 'Canvey Island' }],
      ['national', { team: 'Forest Green Rovers', wasReprieved: true, outcomeStatus: 'reprieved' }],
      ['north', { team: 'Hucknall Town' }],
      ['south', { team: 'Weymouth' }],
      ['south', { team: 'Eastbourne Borough', wasPromoted: false }],
      ['south', { team: 'Maidenhead United', wasReprieved: true, outcomeStatus: 'reprieved' }],
    ],
  },
  {
    year: 2014,
    sourceSlug: '2014–15_Football_Conference',
    titles: ['Conference Premier', 'Conference North', 'Conference South'],
    tables: [
      ['national', 24, 'Barnet', 92, 'Nuneaton Town'],
      ['north', 22, 'Barrow', 87, 'Hyde'],
      ['south', 21, 'Bromley', 77, 'Staines Town'],
    ],
    promoted: {
      national: ['Barnet', 'Bristol Rovers'],
      north: ['Barrow', 'Guiseley'],
      south: ['Bromley', 'Boreham Wood'],
    },
    relegated: {
      national: ['Alfreton Town', 'Dartford', 'AFC Telford United', 'Nuneaton Town'],
      north: ['Colwyn Bay', 'Leamington', 'Hyde'],
      south: ['Farnborough', 'Staines Town'],
    },
    rows: [
      ['south', { team: 'Boreham Wood', pos: 2, points: 75, wasPromoted: true }],
      ['south', { team: 'Hayes & Yeading United', pos: 19, wasRelegated: false }],
      ['south', { team: 'Staines Town', pos: 21, points: 25, wasRelegated: true }],
    ],
    southSchedule: { played: 40, absentClub: 'Salisbury City' },
  },
  {
    year: 2015,
    sourceSlug: '2015–16_National_League',
    titles: ['National League', 'National League North', 'National League South'],
    tables: [
      ['national', 24, 'Cheltenham Town', 101, 'Welling United'],
      ['north', 22, 'Solihull Moors', 85, 'Corby Town'],
      ['south', 22, 'Sutton United', 90, 'Basingstoke Town'],
    ],
    promoted: {
      national: ['Cheltenham Town', 'Grimsby Town'],
      north: ['Solihull Moors', 'North Ferriby United'],
      south: ['Sutton United', 'Maidstone United'],
    },
    relegated: {
      national: ['FC Halifax Town', 'Altrincham', 'Kidderminster Harriers', 'Welling United'],
      north: ['Lowestoft Town', 'Hednesford Town', 'Corby Town'],
      south: ['Havant & Waterlooville', 'Hayes & Yeading United', 'Basingstoke Town'],
    },
    rows: [
      ['national', { team: 'Bromley' }],
      ['national', { team: 'Boreham Wood' }],
      ['south', { team: 'Basingstoke Town', pos: 22, points: 38, wasRelegated: true }],
    ],
    southSchedule: { played: 42 },
  },
  {
    year: 2025,
    rows: [
      [
        'national',
        {
          team: 'Rochdale',
          pos: 2,
          played: 46,
          won: 33,
          drawn: 7,
          lost: 6,
          points: 106,
          wasPromoted: true,
        },
      ],
      ['national', { team: 'Carlisle United', pos: 3, points: 95, wasPromoted: false }],
      ['north', { team: 'South Shields', pos: 2, points: 95, wasPromoted: false }],
      [
        'north',
        { team: 'Kidderminster Harriers', pos: 3, played: 46, points: 87, wasPromoted: true },
      ],
      ['south', { team: 'Hornchurch', pos: 2, played: 46, points: 81, wasPromoted: true }],
      ['south', { team: 'Torquay United', pos: 3, points: 80, wasPromoted: false }],
    ],
    tables: [
      ['national', 24, 'York City', 108, 'Truro City'],
      ['north', 24, 'AFC Fylde', 100, 'Leamington'],
      ['south', 24, 'Worthing', 84, 'Eastbourne Borough'],
    ],
    promoted: {
      national: ['York City', 'Rochdale'],
      north: ['AFC Fylde', 'Kidderminster Harriers'],
      south: ['Worthing', 'Hornchurch'],
    },
    relegated: {
      national: ['Brackley Town', 'Morecambe', 'Braintree Town', 'Truro City'],
      north: ['Curzon Ashton', 'Alfreton Town', 'Peterborough Sports', 'Leamington'],
      south: ['Bath City', 'Chippenham Town', 'Enfield Town', 'Eastbourne Borough'],
    },
  },
];
