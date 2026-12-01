import type { ClubSourceRef } from '../models/output-file.ts';

export const CLUB_IDENTITY_RULES = Object.freeze([
  Object.freeze({
    clubKey: 'addlestone and weybridge town',
    canonicalName: 'Addlestone & Weybridge Town',
    aliases: Object.freeze(['Addlestone', 'Addlestone & Weybridge', 'Addlestone & Weybridge Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Addlestone_%26_Weybridge_Town_F.C.',
        notes:
          'Club history records Addlestone adopting the Addlestone & Weybridge Town name in 1980.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'afc bournemouth',
    canonicalName: 'AFC Bournemouth',
    aliases: Object.freeze(['AFC Bournemouth', 'Bournemouth', 'Bournemouth & Boscombe Athletic']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/AFC_Bournemouth',
        notes:
          'Club history records Bournemouth & Boscombe Athletic and later AFC Bournemouth names.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'arsenal',
    canonicalName: 'Arsenal',
    aliases: Object.freeze(['Arsenal', 'Woolwich Arsenal']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Arsenal_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ashford united',
    canonicalName: 'Ashford United',
    aliases: Object.freeze(['Ashford Town (Kent)', 'Ashford United']),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Ashford_United_F.C.',
        notes:
          'Club history records Ashford Town through 2010 and Ashford United as a 2011 phoenix club.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'atherstone town',
    canonicalName: 'Atherstone Town',
    aliases: Object.freeze(['Atherstone United', 'Atherstone Town', 'Atherstone Town Community']),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Atherstone_Town_F.C.',
        notes:
          'Club history records Atherstone United folding in 2003-04 and reforming as Atherstone Town.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'barry town united',
    canonicalName: 'Barry Town United',
    aliases: Object.freeze(['Barry Town', 'Barry Town United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Barry_Town_United_F.C.',
        notes:
          'Club history records Barry AFC, later Barry Town, and the Barry Town United identity.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'birmingham city',
    canonicalName: 'Birmingham City',
    aliases: Object.freeze([
      'Birmingham City',
      'Birmingham',
      'Small Heath',
      'Small Heath Alliance',
    ]),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Birmingham_City_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'grantham town',
    canonicalName: 'Grantham Town',
    aliases: Object.freeze(['Grantham', 'Grantham Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Grantham_Town_F.C.',
        notes: 'Club history records Grantham being renamed Grantham Town in 1987.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'gresley rovers',
    canonicalName: 'Gresley Rovers',
    aliases: Object.freeze(['Gresley', 'Gresley F.C.', 'Gresley Rovers']),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Gresley_Rovers_F.C.',
        notes:
          'Club history records Gresley Rovers liquidating, reforming as Gresley F.C., and readopting the Gresley Rovers name.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'dunstable town',
    canonicalName: 'Dunstable Town',
    aliases: Object.freeze(['Dunstable', 'Dunstable Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Dunstable_Town_F.C.',
        notes:
          'Club history records a Dunstable successor taking over fixtures and later Dunstable Town periods.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'glossop',
    canonicalName: 'Glossop',
    aliases: Object.freeze(['Glossop', 'Glossop North End']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ebbsfleet united',
    canonicalName: 'Ebbsfleet United',
    aliases: Object.freeze(['Ebbsfleet United', 'Gravesend & Northfleet']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Ebbsfleet_United_F.C.',
        notes:
          'Club history records Gravesend & Northfleet changing name to Ebbsfleet United in 2007.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'emley',
    canonicalName: 'Emley',
    aliases: Object.freeze([
      'AFC Emley',
      'Emley',
      'Emley A.F.C.',
      'Wakefield & Emley',
      'Wakefield-Emley',
    ]),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Emley_A.F.C.',
        notes:
          'Club history records the original Emley relocation/rename chain and the AFC Emley re-establishment.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'fleetwood town',
    canonicalName: 'Fleetwood Town',
    aliases: Object.freeze([
      'Fleetwood',
      'Fleetwood Freeport',
      'Fleetwood Town',
      'Fleetwood Wanderers',
    ]),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Fleetwood_Town_F.C.',
        notes:
          'Club history treats Fleetwood Town as the current incarnation after earlier Fleetwood clubs folded.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'folkestone',
    canonicalName: 'Folkestone',
    aliases: Object.freeze(['Folkestone', 'Folkestone & Shepway', 'Folkestone Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Folkestone_F.C.',
        notes:
          'Club history records Folkestone Town, Folkestone, and Folkestone & Shepway as names of the same folded club.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hartlepool united',
    canonicalName: 'Hartlepool United',
    aliases: Object.freeze(['Hartlepool United', 'Hartlepool', 'Hartlepools United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hartlepool_United_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hampton and richmond borough',
    canonicalName: 'Hampton & Richmond Borough',
    aliases: Object.freeze(['Hampton', 'Hampton & Richmond', 'Hampton & Richmond Borough']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hampton_%26_Richmond_Borough_F.C.',
        notes: 'Club history records the club being founded as Hampton and changing name in 1999.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hillingdon borough',
    canonicalName: 'Hillingdon Borough',
    aliases: Object.freeze(['Yiewsley', 'Hillingdon Borough']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hillingdon_Borough_F.C.',
        notes:
          'Club history records Yiewsley adopting the Hillingdon Borough name after local government reorganisation.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hounslow',
    canonicalName: 'Hounslow',
    aliases: Object.freeze(['Hounslow Town', 'Hounslow']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hounslow_F.C.',
        notes: 'Club history records Hounslow Town being renamed Hounslow in 1966.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'knowsley united',
    canonicalName: 'Knowsley United',
    aliases: Object.freeze(['Kirkby Town', 'Knowsley United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Knowsley_United_F.C.',
        notes:
          'Club history records Kirkby Town moving to Huyton and taking the Knowsley United name in 1988.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'kendal town',
    canonicalName: 'Kendal Town',
    aliases: Object.freeze(['Netherfield', 'Netherfield Kendal', 'Kendal Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Kendal_Town_F.C.',
        notes:
          'Club history records Netherfield being renamed Netherfield Kendal in 1998 and Kendal Town two years later.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hastings united',
    canonicalName: 'Hastings United',
    aliases: Object.freeze(['Hastings Town', 'Hastings United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hastings_United_F.C.',
        notes:
          'Current club history records Hastings Town changing name to Hastings United before the 2002-03 season.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hornchurch',
    canonicalName: 'Hornchurch',
    aliases: Object.freeze(['Hornchurch', 'AFC Hornchurch']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hornchurch_F.C.',
        notes:
          'Club history records the 2005 AFC Hornchurch reformation and later Hornchurch name return.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hyde united',
    canonicalName: 'Hyde United',
    aliases: Object.freeze(['Hyde United', 'Hyde']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hyde_United_F.C.',
        notes: 'Club history records the Hyde F.C. name period and later return to Hyde United.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leamington',
    canonicalName: 'Leamington',
    aliases: Object.freeze(['Leamington', 'AP Leamington']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leamington_F.C.',
        notes:
          'Club history records AP Leamington dropping the AP name and later reactivation as Leamington.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'margate',
    canonicalName: 'Margate',
    aliases: Object.freeze(['Margate', 'Thanet United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Margate_F.C.',
        notes:
          'Club history records the Margate club taking the Thanet United name in 1981 and reverting to Margate in 1989.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leicester city',
    canonicalName: 'Leicester City',
    aliases: Object.freeze(['Leicester City', 'Leicester Fosse']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leicester_City_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leicester united',
    canonicalName: 'Leicester United',
    aliases: Object.freeze(['Enderby Town', 'Leicester United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leicester_United_F.C.',
        notes: 'Club history records Leicester United being originally formed as Enderby Town.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leigh genesis',
    canonicalName: 'Leigh Genesis',
    aliases: Object.freeze(['Leigh Genesis', 'Leigh RMI', 'Horwich RMI']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leigh_Genesis_F.C.',
        notes:
          'Club history records Horwich RMI relocating as Leigh RMI and later changing name to Leigh Genesis.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leyton orient',
    canonicalName: 'Leyton Orient',
    aliases: Object.freeze(['Leyton Orient', 'Orient', 'Clapton Orient']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leyton_Orient_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leyton',
    canonicalName: 'Leyton',
    aliases: Object.freeze(['Leyton', 'Leyton-Wingate', 'Leyton Wingate']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Leyton_F.C.',
        notes:
          'Club history records the 1975 Leyton-Wingate merger identity, 1992 split, and later Leyton continuation.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'manchester city',
    canonicalName: 'Manchester City',
    aliases: Object.freeze(['Manchester City', 'Ardwick']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Manchester_City_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'manchester united',
    canonicalName: 'Manchester United',
    aliases: Object.freeze([
      'Manchester United',
      'Newton Heath',
      'Newton Heath LYR',
      'Newton Heath LYR FC',
    ]),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'football-club-history-database',
        sourceUrl: 'https://www.fchd.info/MANCHESU.HTM',
        notes: 'FCHD records Manchester United as Newton Heath changed name in 1902.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'milton keynes city',
    canonicalName: 'Milton Keynes City',
    aliases: Object.freeze(['Bletchley Town', 'Milton Keynes City']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Milton_Keynes_City_F.C.',
        notes:
          'Tracked rows refer to the first Milton Keynes City incarnation, formerly Bletchley Town, which wound up in 1985.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'port vale',
    canonicalName: 'Port Vale',
    aliases: Object.freeze(['Port Vale', 'Burslem Port Vale']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Port_Vale_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'redbridge forest',
    canonicalName: 'Redbridge Forest',
    aliases: Object.freeze(['Leytonstone & Ilford', 'Leytonstone/Ilford', 'Redbridge Forest']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Redbridge_Forest_F.C.',
        notes:
          'Club history records Leytonstone & Ilford adopting the Redbridge Forest name before the Dagenham merger.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'radcliffe',
    canonicalName: 'Radcliffe',
    aliases: Object.freeze(['Radcliffe Borough', 'Radcliffe']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Radcliffe_F.C.',
        notes: 'Club history records Radcliffe Borough officially dropping Borough in 2018.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'redbridge',
    canonicalName: 'Redbridge',
    aliases: Object.freeze(['Ford United', 'Redbridge']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Redbridge_F.C.',
        notes: 'Club history records Ford United changing name to Redbridge in July 2004.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'road-sea southampton',
    canonicalName: 'Road-Sea Southampton',
    aliases: Object.freeze(['Road-Sea Southampton', 'R.S. Southampton', 'RS Southampton']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Road-Sea_Southampton_F.C.',
        notes:
          'Club history records Road-Sea becoming known as R.S. Southampton after joining the Southern League.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'runcorn fc halton',
    canonicalName: 'Runcorn FC Halton',
    aliases: Object.freeze(['Runcorn FC Halton', 'Runcorn']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Runcorn_F.C._Halton',
        notes:
          'Club history records Runcorn F.C. renaming to Runcorn FC Halton before folding in 2006.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'scunthorpe united',
    canonicalName: 'Scunthorpe United',
    aliases: Object.freeze(['Scunthorpe United', 'Scunthorpe & Lindsey United']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Scunthorpe_United_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'sheffield wednesday',
    canonicalName: 'Sheffield Wednesday',
    aliases: Object.freeze(['Sheffield Wednesday', 'The Wednesday']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Sheffield_Wednesday_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'shepshed dynamo',
    canonicalName: 'Shepshed Dynamo',
    aliases: Object.freeze(['Shepshed Albion', 'Shepshed Charterhouse', 'Shepshed Dynamo']),
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Shepshed_Dynamo_F.C.',
        notes:
          'Club history records Shepshed Charterhouse reverting to Shepshed Albion before restructuring as Shepshed Dynamo in 1994.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'st leonards',
    canonicalName: 'St. Leonards',
    aliases: Object.freeze(['STAMCO', 'St. Leonards Stamcroft', 'St. Leonards']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/St._Leonards_F.C.',
        notes:
          'Club history records STAMCO, St. Leonards Stamcroft, and St. Leonards names before the club folded.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'stevenage',
    canonicalName: 'Stevenage',
    aliases: Object.freeze(['Stevenage', 'Stevenage Borough']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Stevenage_F.C.',
        notes: 'Club history records dropping Borough from the club name in June 2010.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'stoke city',
    canonicalName: 'Stoke City',
    aliases: Object.freeze(['Stoke City', 'Stoke']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Stoke_City_F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'swansea city',
    canonicalName: 'Swansea City',
    aliases: Object.freeze(['Swansea City', 'Swansea Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Swansea_City_A.F.C.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'thurrock',
    canonicalName: 'Thurrock',
    aliases: Object.freeze(['Purfleet', 'Thurrock']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Thurrock_F.C.',
        notes: 'Club history records Purfleet as the previous name before the Thurrock identity.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'tonbridge angels',
    canonicalName: 'Tonbridge Angels',
    aliases: Object.freeze(['Tonbridge', 'Tonbridge Angels']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Tonbridge_Angels_F.C.',
        notes: 'Club history records Tonbridge Football Club becoming known as the Angels.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'walsall',
    canonicalName: 'Walsall',
    aliases: Object.freeze(['Walsall', 'Walsall Town Swifts']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'football-club-history-database',
        sourceUrl: 'https://www.fchd.info/WALSALL.HTM',
        notes: 'FCHD records Walsall as Walsall Town Swifts changed name in 1895-96.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rugby town',
    canonicalName: 'Rugby Town',
    aliases: Object.freeze(['VS Rugby', 'Rugby United', 'Rugby Town']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Rugby_Town_F.C.',
        notes:
          'Club history records VS Rugby becoming Rugby United in 2000 and Rugby Town in 2005.',
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'wokingham town',
    canonicalName: 'Wokingham Town',
    aliases: Object.freeze(['Wokingham Town', 'Wokingham & Emmbrook']),
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Wokingham_Town_F.C.',
        notes:
          'Club history records Wokingham Town merging into Wokingham & Emmbrook in 2004 and the club returning to the Wokingham Town name in 2024.',
      }),
    ]),
  }),
]);

export const TEMPORAL_CLUB_IDENTITY_RULES = Object.freeze([
  Object.freeze({
    name: 'Accrington Stanley',
    endSeason: 1961,
    clubKey: 'accrington stanley 1891',
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Former EFL list distinguishes Accrington Stanley (1891) from the new Accrington Stanley formed in 1968.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Chester',
    endSeason: 1982,
    clubKey: 'chester city',
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Earlier Football League Chester records belong to the Chester City identity; modern Chester is a successor club.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Darlington',
    endSeason: 2009,
    clubKey: 'darlington 1883',
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Former EFL list describes Darlington as defunct with a revived version later playing.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Darlington 1883',
    startSeason: 2012,
    endSeason: 2017,
    clubKey: 'darlington',
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Darlington_F.C.',
        notes:
          'Darlington 1883 was the successor club name before the FA approved the Darlington name again.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Gateshead',
    endSeason: 1959,
    clubKey: 'gateshead 1899',
    relationship: 'successor',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Former EFL list describes the older Gateshead club as defunct with new Gateshead and South Shields clubs formed.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Hastings United',
    endSeason: 1984,
    clubKey: 'hastings united 1948',
    relationship: 'successor',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Hastings_United_F.C._(1948)',
        notes:
          'The original Hastings United club formed in 1948 folded in 1985; later Hastings United rows belong to the renamed Hastings Town club.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Ilkeston Town',
    startSeason: 2017,
    clubKey: 'ilkeston town 2017',
    relationship: 'successor',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Ilkeston_Town_F.C.',
        notes:
          'Current Ilkeston Town was formed in 2017 after Ilkeston F.C. folded, distinct from the 1945 club.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Maidstone United',
    endSeason: 1992,
    clubKey: 'maidstone united 1897',
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Former EFL list describes Maidstone United as liquidated with a revived version later playing.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Newport County',
    endSeason: 1987,
    clubKey: 'newport county 1912',
    relationship: 'phoenix',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'former-efl-clubs-list',
        sourceUrl: 'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs',
        notes:
          'Former EFL list describes Newport County as defunct with a revived version later playing.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'Newport',
    startSeason: 1995,
    endSeason: 1996,
    clubKey: 'newport county',
    relationship: 'rename',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Newport_County_A.F.C.',
        notes:
          'Newport County won Southern League Midland Division promotion in 1994-95 and played Southern League Premier Division until relegation in 1997.',
      }),
    ]),
  }),
  Object.freeze({
    name: 'South Shields',
    endSeason: 1929,
    clubKey: 'gateshead 1899',
    relationship: 'relocation',
    sourceRefs: Object.freeze([
      Object.freeze({
        type: 'wikipedia-club-page',
        sourceUrl: 'https://en.wikipedia.org/wiki/Gateshead_A.F.C.',
        notes:
          'The original South Shields club relocated to Gateshead in 1930 and adopted the Gateshead name.',
      }),
    ]),
  }),
]);

export const CLUB_CANONICAL_NAME_OVERRIDES: Readonly<Record<string, string>> = Object.freeze({
  'accrington stanley 1891': 'Accrington Stanley (1891)',
  'darlington 1883': 'Darlington (1883)',
  'gateshead 1899': 'Gateshead (1899)',
  'hastings united 1948': 'Hastings United (1948)',
  'ilkeston town 2017': 'Ilkeston Town (2017)',
  'maidstone united 1897': 'Maidstone United (1897)',
  'newport county 1912': 'Newport County (1912)',
});

const FORMER_EFL_CLUBS_URL =
  'https://en.wikipedia.org/wiki/List_of_former_English_Football_League_clubs';
const WIKIPEDIA_CLUB_PAGE_SOURCE_TYPE = 'wikipedia-club-page';

function sourceRef(type: string, sourceUrl: string, notes?: string) {
  return Object.freeze({
    type,
    sourceUrl,
    ...(notes ? { notes } : {}),
  });
}

function wikipediaClubSource(sourceUrl: string, notes?: string) {
  return sourceRef(WIKIPEDIA_CLUB_PAGE_SOURCE_TYPE, sourceUrl, notes);
}

function lifecycleEvent({
  type,
  season,
  date,
  label,
  notes,
  sourceRefs,
}: {
  type: string;
  season: number;
  date?: string;
  label: string;
  notes?: string;
  sourceRefs: readonly ClubSourceRef[];
}) {
  return Object.freeze({
    type,
    season,
    ...(date ? { date } : {}),
    label,
    ...(notes ? { notes } : {}),
    sourceRefs,
  });
}

function statusOnlyRule({
  clubKey,
  current,
  reason,
  reasonLabel,
  sourceRefs,
}: {
  clubKey: string;
  current: string;
  reason: string;
  reasonLabel: string;
  sourceRefs: readonly ClubSourceRef[];
}) {
  return Object.freeze({
    clubKey,
    status: Object.freeze({
      current,
      reason,
      reasonLabel,
      sourceRefs,
    }),
  });
}

const FORMER_EFL_CLUBS_SOURCE = Object.freeze([
  sourceRef('former-efl-clubs-list', FORMER_EFL_CLUBS_URL),
]);

const CLUB_SOURCE_REFS = Object.freeze({
  accrington: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Accrington_F.C.',
      'Used for Football League resignation and folding context.'
    ),
  ]),
  accringtonStanley1891: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Accrington_Stanley_F.C._(1891)',
      'Used for Football League resignation, liquidation, and separate identity context.'
    ),
  ]),
  darwen1870: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Darwen_F.C._(1870)',
      'Used for original Darwen winding-up and phoenix club context.'
    ),
  ]),
  bury: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bury_F.C.',
      'Used for EFL expulsion and later merger context.'
    ),
  ]),
  bradfordParkAvenue: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bradford_(Park_Avenue)_A.F.C.',
      'Used for Football League replacement and liquidation context.'
    ),
  ]),
  wimbledon: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Wimbledon_F.C.',
      'Used for relocation approval, Milton Keynes move, and supporter phoenix context.'
    ),
  ]),
  afcWimbledon: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/AFC_Wimbledon',
      'Used for supporter-founded phoenix club context.'
    ),
  ]),
  miltonKeynesDons: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Milton_Keynes_Dons_F.C.',
      'Used for Wimbledon relocation and Milton Keynes Dons formation context.'
    ),
  ]),
  leedsCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leeds_City_F.C.',
      'Used for expulsion, dissolution, and Leeds United replacement context.'
    ),
  ]),
  aldershot: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Aldershot_F.C.',
      'Used for in-season Football League resignation and winding-up context.'
    ),
  ]),
  aldershotTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Aldershot_Town_F.C.',
      'Used for Aldershot Town foundation after Aldershot folded.'
    ),
  ]),
  addlestoneAndWeybridgeTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Addlestone_%26_Weybridge_Town_F.C.',
      'Used for Addlestone rename and 1985 dissolution context.'
    ),
  ]),
  alvechurch: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Alvechurch_F.C.',
      'Used for Alvechurch fold/re-establishment/name-return and current lower-division status context.'
    ),
  ]),
  andover: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Andover_F.C.',
      'Used for Andover 2011 dissolution and Andover Lions successor context.'
    ),
  ]),
  ashfordUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ashford_United_F.C.',
      'Used for Ashford Town predecessor and Ashford United phoenix club context.'
    ),
  ]),
  atherstoneTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Atherstone_Town_F.C.',
      'Used for Atherstone United fold/reformation and current lower-division status context.'
    ),
  ]),
  baldockTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Baldock_Town_F.C.',
      'Used for Baldock Town original club folding, reformation, and current lower-division status context.'
    ),
  ]),
  bamberBridge: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bamber_Bridge_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  barking: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Barking_F.C.',
      'Used for Barking merger, re-establishment, and current lower-division status context.'
    ),
  ]),
  barryTownUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Barry_Town_United_F.C.',
      'Used for Barry Town identity and current Welsh pyramid status context.'
    ),
  ]),
  bashley: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bashley_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  bedworthUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bedworth_United_F.C.',
      'Used for Bedworth Town fold/replacement and current lower-division status context.'
    ),
  ]),
  bishopAuckland: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bishop_Auckland_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  bridgendTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bridgend_Town_A.F.C.',
      'Used for Bridgend Town merger into Pen-y-Bont context.'
    ),
  ]),
  bridlingtonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bridlington_Town_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  caernarfonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Caernarfon_Town_F.C.',
      'Used for current Welsh pyramid status and outside tracked English coverage context.'
    ),
  ]),
  canterburyCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Canterbury_City_F.C.',
      'Used for Canterbury City fold/reformation and current lower-division status context.'
    ),
  ]),
  chertseyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Chertsey_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  clevedonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Clevedon_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  chesterCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Chester_City_F.C.',
      'Used for expulsion, winding-up, and Chester phoenix context.'
    ),
  ]),
  chester: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Chester_F.C.',
      'Used for Chester reformation after Chester City liquidation.'
    ),
  ]),
  granthamTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Grantham_Town_F.C.',
      'Used for Grantham rename and current lower-division status context.'
    ),
  ]),
  newportCounty: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Newport_County_A.F.C.',
      'Used for Newport County bankruptcy and supporter reformation context.'
    ),
  ]),
  maidstoneUnited1897: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Maidstone_United_F.C._(1897)',
      'Used for Football League resignation, liquidation, and revived club context.'
    ),
  ]),
  sunderlandAlbion: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Sunderland_Albion_F.C.',
      'Used for Sunderland Albion dissolution context.'
    ),
  ]),
  birminghamStGeorges: Object.freeze([
    wikipediaClubSource(
      "https://en.wikipedia.org/wiki/Birmingham_St_George's_F.C.",
      "Used for Birmingham St George's dissolution context."
    ),
  ]),
  bootle1879: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bootle_F.C._(1879)',
      'Used for original Bootle Football League resignation and liquidation context.'
    ),
  ]),
  rotherhamTown1878: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rotherham_Town_F.C._(1878)',
      'Used for the original Rotherham Town Football League club dissolution context.'
    ),
  ]),
  rotherhamTown1899: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rotherham_Town_F.C._(1899)',
      'Used for the later Rotherham Town merger into Rotherham United context.'
    ),
  ]),
  burtonWanderers: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Burton_Wanderers_F.C.',
      'Used for Burton Wanderers merger into Burton United.'
    ),
  ]),
  burtonUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Burton_United_F.C.',
      'Used for Burton United formation from Burton Swifts and Burton Wanderers, later merger context.'
    ),
  ]),
  newBrightonTower: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/New_Brighton_Tower_F.C.',
      'Used for New Brighton Tower disbanding context.'
    ),
  ]),
  chesterfield: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Chesterfield_F.C.',
      'Used for Chesterfield Town liquidation and current Chesterfield reformation context.'
    ),
  ]),
  middlesbroughIronopolis: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Middlesbrough_Ironopolis',
      'Used for Middlesbrough Ironopolis dissolution context.'
    ),
  ]),
  loughborough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Loughborough_F.C.',
      'Used for Loughborough dissolution context.'
    ),
  ]),
  burtonSwifts: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Burton_Swifts_F.C.',
      'Used for Burton Swifts merger into Burton United.'
    ),
  ]),
  rotherhamCounty: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rotherham_County_F.C.',
      'Used for Rotherham County merger into Rotherham United.'
    ),
  ]),
  aberdareAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Aberdare_Athletic_F.C.',
      'Used for Aberdare Athletic dissolution context.'
    ),
  ]),
  thames: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Thames_F.C.',
      'Used for Thames dissolution context.'
    ),
  ]),
  wiganBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Wigan_Borough_F.C.',
      'Used for Wigan Borough dissolution context.'
    ),
  ]),
  salisburyCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Salisbury_City_F.C.',
      'Used for Salisbury City dissolution context.'
    ),
  ]),
  southLiverpool: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/South_Liverpool_F.C.',
      'Used for South Liverpool fold/re-establishment and current lower-division status context.'
    ),
  ]),
  northFerribyUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/North_Ferriby_United_A.F.C.',
      'Used for North Ferriby United dissolution context.'
    ),
  ]),
  macclesfieldTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Macclesfield_Town_F.C.',
      'Used for Macclesfield Town winding-up context.'
    ),
  ]),
  farsleyCeltic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Farsley_Celtic_F.C.',
      'Used for Farsley Celtic fold/reform/name-return/dissolution context.'
    ),
  ]),
  merthyrTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Merthyr_Town_F.C.',
      'Used for Merthyr Town, Merthyr Tydfil, liquidation, and reformed Merthyr Town context.'
    ),
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Merthyr_Tydfil_F.C.',
      'Used for Merthyr Tydfil liquidation and successor Merthyr Town context.'
    ),
  ]),
  hornchurch: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hornchurch_F.C.',
      'Used for AFC Hornchurch reformation, Hornchurch name return, and current lower-division status context.'
    ),
  ]),
  leamington: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leamington_F.C.',
      'Used for AP Leamington name change, dormant period, reactivation, and current lower-division status context.'
    ),
  ]),
  ashtonUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ashton_United_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  aylesburyUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Aylesbury_United_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  bangorCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bangor_City_F.C.',
      'Used for Cymru North withdrawal and compulsory strike-off dissolution context.'
    ),
  ]),
  bangorCity1876: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bangor_1876_F.C.',
      'Used for Bangor City 1876 supporter breakaway/successor context.'
    ),
  ]),
  basingstokeTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Basingstoke_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  bognorRegisTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bognor_Regis_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  bromsgroveRovers: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bromsgrove_Rovers_F.C.',
      'Used for administration, Southern League expulsion, and dissolution context.'
    ),
  ]),
  bromsgroveSporting: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Bromsgrove_Sporting_F.C.',
      'Used for supporter consortium formation and Bromsgrove Sporting successor context.'
    ),
  ]),
  burscough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Burscough_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  cambridgeCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Cambridge_City_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  carshaltonAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Carshalton_Athletic_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  colwynBay: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Colwyn_Bay_F.C.',
      'Used for current Welsh pyramid status and outside tracked English coverage context.'
    ),
  ]),
  colneDynamoes: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Colne_Dynamoes_F.C.',
      'Used for Colne Dynamoes denied-promotion and dissolution context.'
    ),
  ]),
  corbyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Corby_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  croydon: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Croydon_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  dagenham: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dagenham_F.C.',
      'Used for Dagenham merger into Dagenham & Redbridge.'
    ),
  ]),
  dorchesterTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dorchester_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  dorking: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dorking_F.C.',
      'Used for Dorking merger/collapse and later Dorking Town/Dorking F.C. context.'
    ),
  ]),
  dover: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dover_F.C.',
      'Used for Dover F.C. 1983 dissolution and Dover Athletic successor context.'
    ),
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dover_Athletic_F.C.',
      'Used for Dover Athletic formation after Dover F.C. folded.'
    ),
  ]),
  dudleyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dudley_Town_F.C.',
      'Used for Dudley Town closure/reformation and current lower-division status context.'
    ),
  ]),
  dunstableTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dunstable_Town_F.C.',
      'Used for Dunstable fold/reformation and 2026 dissolution context.'
    ),
  ]),
  emley: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Emley_A.F.C.',
      'Used for Emley relocation, Wakefield rename, AFC Emley re-establishment, and current lower-division status context.'
    ),
  ]),
  epsomAndEwell: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Epsom_%26_Ewell_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  farehamTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Fareham_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  fleetwoodTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Fleetwood_Town_F.C.',
      'Used for Fleetwood fold/reformation/name history and current Football League status context.'
    ),
  ]),
  folkestone: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Folkestone_F.C.',
      'Used for Folkestone/Folkestone & Shepway rename and 1990 fold context.'
    ),
  ]),
  folkestoneInvicta: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Folkestone_Invicta_F.C.',
      'Used for current Folkestone Invicta status and separate spiritual-successor context.'
    ),
  ]),
  gooleTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Goole_Town_F.C.',
      'Used for Goole Town 1996 fold and Goole A.F.C. replacement context.'
    ),
  ]),
  gooleAfc: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Goole_A.F.C.',
      'Used for Goole A.F.C. formation after Goole Town folded and current lower-division status context.'
    ),
  ]),
  gresleyRovers: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Gresley_Rovers_F.C.',
      'Used for Gresley Rovers liquidation, Gresley F.C. reformation, name return, and current lower-division status context.'
    ),
  ]),
  halesowenTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Halesowen_Town_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  hamptonAndRichmondBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hampton_%26_Richmond_Borough_F.C.',
      'Used for Hampton name change and current National League South status context.'
    ),
  ]),
  harlowTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Harlow_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  harrowBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Harrow_Borough_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  hastingsUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hastings_United_F.C.',
      'Used for Hastings Town rename to Hastings United and current lower-division status context.'
    ),
  ]),
  hastingsUnited1948: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hastings_United_F.C._(1948)',
      'Used for the original Hastings United 1948 club fold context.'
    ),
  ]),
  hendon: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hendon_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  heybridgeSwifts: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Heybridge_Swifts_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  hillingdonBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hillingdon_Borough_F.C.',
      'Used for Yiewsley/Hillingdon Borough rename, winding-up, merger, reformation, and 2026 dissolution context.'
    ),
  ]),
  hitchinTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hitchin_Town_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  hounslow: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hounslow_F.C.',
      'Used for Hounslow Town rename and merger with Feltham context.'
    ),
  ]),
  leicesterUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leicester_United_F.C.',
      'Used for Enderby Town rename, 1996 winding-up, and 2023 Leicester United reformation context.'
    ),
  ]),
  droylsden: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Droylsden_F.C.',
      'Used for pandemic withdrawal, return to the pyramid, and current lower-division status context.'
    ),
  ]),
  eastThurrockUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/East_Thurrock_United_F.C.',
      'Used for East Thurrock United liquidation and phoenix club context.'
    ),
  ]),
  eastThurrockCommunity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/East_Thurrock_United_F.C.',
      'Used for East Thurrock Community phoenix club context.'
    ),
  ]),
  eastwoodTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Eastwood_Town_F.C.',
      'Used for Eastwood Town resignation, dissolution, and successor club context.'
    ),
  ]),
  eastwoodCfc: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Eastwood_C.F.C.',
      'Used for Eastwood Community formation after Eastwood Town folded.'
    ),
  ]),
  enfield: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Enfield_F.C.',
      'Used for Enfield liquidation, reformation as Enfield 1893, and current lower-division status context.'
    ),
  ]),
  enfieldTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Enfield_Town_F.C.',
      'Used for supporter breakaway from Enfield context.'
    ),
  ]),
  fcUnitedOfManchester: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/F.C._United_of_Manchester',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  frickleyAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Frickley_Athletic_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  gosportBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Gosport_Borough_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  graysAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Grays_Athletic_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  hednesfordTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hednesford_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  hinckleyUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hinckley_United_F.C.',
      'Used for Hinckley United winding-up and successor club context.'
    ),
  ]),
  hinckleyAfc: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hinckley_A.F.C.',
      'Used for Hinckley AFC supporter-owned phoenix club context.'
    ),
  ]),
  histon: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Histon_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  hucknallTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hucknall_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  kingsLynn: Object.freeze([
    wikipediaClubSource(
      "https://en.wikipedia.org/wiki/King's_Lynn_F.C.",
      "Used for King's Lynn winding-up and phoenix club context."
    ),
  ]),
  kingsLynnTown: Object.freeze([
    wikipediaClubSource(
      "https://en.wikipedia.org/wiki/King's_Lynn_Town_F.C.",
      "Used for King's Lynn Town phoenix club context."
    ),
  ]),
  knowsleyUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Knowsley_United_F.C.',
      'Used for Kirkby Town rename and Knowsley United dissolution context.'
    ),
  ]),
  kingstonian: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Kingstonian_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  lancasterCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Lancaster_City_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  leekTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leek_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  leighGenesis: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leigh_Genesis_F.C.',
      'Used for Leigh RMI name change, senior side fold, and current lower-division status context.'
    ),
  ]),
  leatherhead: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leatherhead_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  leyton: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Leyton_F.C.',
      'Used for Leyton-Wingate merger identity, Leyton continuation, and 2011 dissolution context.'
    ),
  ]),
  lewes: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Lewes_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  lowestoftTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Lowestoft_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  margate: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Margate_F.C.',
      'Used for Thanet United rename period, current lower-division status, and below tracked coverage context.'
    ),
  ]),
  marlow: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Marlow_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  matlockTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Matlock_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  merthyrTydfil: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Merthyr_Tydfil_F.C.',
      'Used for Merthyr Tydfil liquidation and Merthyr Town successor context.'
    ),
  ]),
  minehead: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Minehead_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  miltonKeynesCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Milton_Keynes_City_F.C.',
      'Used for Bletchley Town rename, first Milton Keynes City dissolution, and separate later same-name club context.'
    ),
  ]),
  molesey: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Molesey_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  mossley: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Mossley_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  kendalTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Kendal_Town_F.C.',
      'Used for Netherfield rename and current lower-division status context.'
    ),
  ]),
  newportIsleOfWight: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Newport_(IOW)_F.C.',
      'Used for Newport Isle of Wight Southern League history and current lower-division status context.'
    ),
  ]),
  northwood: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Northwood_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  rhyl: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rhyl_F.C.',
      'Used for Rhyl withdrawal, dissolution, and phoenix club context.'
    ),
  ]),
  roadSeaSouthampton: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Road-Sea_Southampton_F.C.',
      'Used for Road-Sea/R.S. Southampton naming and 1987 disbanding context.'
    ),
  ]),
  rothwellTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rothwell_Town_F.C.',
      'Used for Rothwell Town dissolution context.'
    ),
  ]),
  rushdenTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rushden_Town_F.C.',
      'Used for Rushden Town merger into Rushden & Diamonds context.'
    ),
  ]),
  shepshedDynamo: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Shepshed_Dynamo_F.C.',
      'Used for Shepshed Charterhouse, Shepshed Albion, and Shepshed Dynamo lineage context.'
    ),
  ]),
  sittingbourne: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Sittingbourne_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  spennymoorUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Spennymoor_United_A.F.C.',
      'Used for Spennymoor United resignation, folding, and Spennymoor Town lineage context.'
    ),
  ]),
  spennymoorTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Spennymoor_Town_F.C.',
      'Used for Spennymoor Town formation after the Spennymoor United and Evenwood Town merger/rebuild.'
    ),
  ]),
  stLeonards: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/St._Leonards_F.C.',
      'Used for STAMCO/St. Leonards Stamcroft naming and folding context.'
    ),
  ]),
  stourbridge: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Stourbridge_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  sudburyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Sudbury_Town_F.C.',
      'Used for Sudbury Town merger into A.F.C. Sudbury context.'
    ),
  ]),
  afcSudbury: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/A.F.C._Sudbury',
      'Used for A.F.C. Sudbury formation from Sudbury Town and Sudbury Wanderers.'
    ),
  ]),
  suttonColdfieldTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Sutton_Coldfield_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  tilbury: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Tilbury_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  tivertonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Tiverton_Town_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  tonbridgeAngels: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Tonbridge_Angels_F.C.',
      'Used for Tonbridge name continuity and current National League South status context.'
    ),
  ]),
  tootingAndMitchamUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Tooting_%26_Mitcham_United_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  rugbyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rugby_Town_F.C.',
      'Used for VS Rugby rename sequence and current lower-division status context.'
    ),
  ]),
  nuneatonBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Nuneaton_Town_F.C.',
      'Used for Nuneaton Borough liquidation and current Nuneaton Town successor context.'
    ),
  ]),
  oswestryTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Oswestry_Town_F.C.',
      'Used for Oswestry Town abeyance and merger into Total Network Solutions context.'
    ),
  ]),
  pooleTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Poole_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  radcliffe: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Radcliffe_F.C.',
      'Used for Radcliffe Borough rename and current National League North status context.'
    ),
  ]),
  redbridge: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Redbridge_F.C.',
      'Used for Ford United name change and current lower-division status context.'
    ),
  ]),
  redditchUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Redditch_United_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  runcornFcHalton: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Runcorn_F.C._Halton',
      'Used for Runcorn/Runcorn FC Halton dissolution and Runcorn Linnets context.'
    ),
  ]),
  runcornLinnets: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Runcorn_Linnets_F.C.',
      'Used for Runcorn Linnets supporter-owned phoenix club context.'
    ),
  ]),
  walthamstowAvenue: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Walthamstow_Avenue_F.C.',
      'Used for Walthamstow Avenue merger into Leytonstone/Ilford context.'
    ),
  ]),
  waltonAndHersham: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Walton_%26_Hersham_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  waterlooville: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Waterlooville_F.C.',
      'Used for Waterlooville merger into Havant & Waterlooville context.'
    ),
  ]),
  wellingboroughTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Wellingborough_Town_F.C.',
      'Used for Wellingborough Town fold, refounding, and current lower-division status context.'
    ),
  ]),
  whitbyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Whitby_Town_F.C.',
      'Used for current lower-division status and tracked sparse coverage context.'
    ),
  ]),
  whitleyBay: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Whitley_Bay_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  willenhallTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Willenhall_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  windsorAndEton: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Windsor_%26_Eton_F.C._(1892)',
      'Used for original Windsor & Eton winding-up and successor club context.'
    ),
  ]),
  winsfordUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Winsford_United_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  witneyTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Witney_Town_F.C.',
      'Used for Witney Town fold/reformation sequence and current lower-division status context.'
    ),
  ]),
  wivenhoeTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Wivenhoe_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  wokinghamTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Wokingham_Town_F.C.',
      'Used for Wokingham Town merger, Wokingham & Emmbrook period, and current lower-division status context.'
    ),
  ]),
  staffordRangers: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Stafford_Rangers_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  stainesTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Staines_Town_F.C.',
      'Used for Staines Town dissolution context.'
    ),
  ]),
  thurrock: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Thurrock_F.C.',
      'Used for Thurrock resignation and dissolution context.'
    ),
  ]),
  trowbridgeTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Trowbridge_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  whitehawk: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Whitehawk_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  wittonAlbion: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Witton_Albion_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  gainsboroughTrinity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Gainsborough_Trinity_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  durhamCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Durham_City_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  ashington: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ashington_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  nelson: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Nelson_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  newBrighton: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/New_Brighton_A.F.C.',
      'Used for original New Brighton dissolution and later same-name club context.'
    ),
  ]),
  gateshead: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Gateshead_F.C.',
      'Used for modern Gateshead successor context.'
    ),
  ]),
  glossop: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Glossop_North_End_A.F.C.',
      'Used for current North West Counties League status and below tracked coverage context.'
    ),
    sourceRef(
      'wikipedia-league-page',
      'https://en.wikipedia.org/wiki/North_West_Counties_Football_League',
      'Used for North West Counties League levels 9-10 context.'
    ),
  ]),
  workington: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Workington_A.F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  halifaxTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Halifax_Town_A.F.C.',
      'Used for Halifax Town closure and FC Halifax Town phoenix context.'
    ),
  ]),
  hyde: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hyde_United_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  nuneatonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Nuneaton_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  billericayTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Billericay_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  guiseley: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Guiseley_A.F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  concordRangers: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Concord_Rangers_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  dulwichHamlet: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dulwich_Hamlet_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  hungerfordTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hungerford_Town_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  ketteringTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Kettering_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  banburyUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Banbury_United_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  bishopsStortford: Object.freeze([
    wikipediaClubSource(
      "https://en.wikipedia.org/wiki/Bishop's_Stortford_F.C.",
      "Used for Bishop's Stortford current lower-division status and tracked coverage context."
    ),
  ]),
  blythSpartans: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Blyth_Spartans_A.F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  dartford: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dartford_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  gloucesterCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Gloucester_City_A.F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  havantAndWaterlooville: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Havant_%26_Waterlooville_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  tauntonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Taunton_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  aveley: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Aveley_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  needhamMarket: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Needham_Market_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  stAlbansCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/St_Albans_City_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  warringtonTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Warrington_Town_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  wellingUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Welling_United_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  stalybridgeCeltic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Stalybridge_Celtic_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  darlington: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Darlington_F.C.',
      'Used for current Darlington successor/phoenix and lower-division status context.'
    ),
  ]),
  cheshunt: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Cheshunt_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  rushallOlympic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rushall_Olympic_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
  weymouth: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Weymouth_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  northwichVictoria: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Northwich_Victoria_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  herefordUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hereford_United_F.C.',
      'Used for winding-up and successor club context.'
    ),
  ]),
  hereford: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hereford_F.C.',
      'Used for Hereford foundation as a phoenix club.'
    ),
  ]),
  rushdenAndDiamonds: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Rushden_%26_Diamonds_F.C.',
      'Used for Conference expulsion and dissolution context.'
    ),
  ]),
  afcRushdenAndDiamonds: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/AFC_Rushden_%26_Diamonds',
      'Used for supporter phoenix formation context.'
    ),
  ]),
  scarborough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Scarborough_F.C.',
      'Used for winding-up and Scarborough Athletic context.'
    ),
  ]),
  scarboroughAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Scarborough_Athletic_F.C.',
      'Used for Scarborough Athletic phoenix formation context.'
    ),
  ]),
  canveyIsland: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Canvey_Island_F.C.',
      'Used for current lower-division status and below tracked coverage context.'
    ),
  ]),
  farnboroughTown: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Farnborough_F.C.',
      'Used for Farnborough Town administration/name-continuation and current Farnborough context.'
    ),
  ]),
  farnborough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Farnborough_F.C.',
      'Used for current Farnborough continuation after Farnborough Town.'
    ),
  ]),
  fisherAthletic: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Fisher_Athletic_F.C.',
      'Used for Fisher Athletic winding-up and Fisher F.C. successor context.'
    ),
  ]),
  fisher: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Fisher_F.C.',
      'Used for Fisher F.C. formation after Fisher Athletic folded.'
    ),
  ]),
  ebbsfleetUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ebbsfleet_United_F.C.',
      'Used for Gravesend & Northfleet name change to Ebbsfleet United.'
    ),
  ]),
  hayes: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hayes_F.C.',
      'Used for Hayes merger into Hayes & Yeading United.'
    ),
  ]),
  hayesAndYeadingUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Hayes_%26_Yeading_United_F.C.',
      'Used for Hayes and Yeading merger into Hayes & Yeading United.'
    ),
  ]),
  yeading: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Yeading_F.C.',
      'Used for Yeading merger into Hayes & Yeading United.'
    ),
  ]),
  ilkestonTown1945: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ilkeston_Town_F.C._(1945)',
      'Used for 1945 Ilkeston Town liquidation and Ilkeston F.C. successor context.'
    ),
  ]),
  ilkestonFc: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ilkeston_F.C.',
      'Used for Ilkeston F.C. formation, winding-up, and current Ilkeston Town successor context.'
    ),
  ]),
  ilkestonTown2017: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Ilkeston_Town_F.C.',
      'Used for current Ilkeston Town formation after Ilkeston F.C. folded.'
    ),
  ]),
  moorGreen: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Moor_Green_F.C.',
      'Used for Moor Green merger into Solihull Moors.'
    ),
  ]),
  solihullMoors: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Solihull_Moors_F.C.',
      'Used for Solihull Moors formation from Moor Green and Solihull Borough.'
    ),
  ]),
  solihullBorough: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Solihull_Borough_F.C.',
      'Used for Solihull Borough merger into Solihull Moors.'
    ),
  ]),
  redbridgeForest: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Redbridge_Forest_F.C.',
      'Used for Redbridge Forest merger into Dagenham & Redbridge.'
    ),
  ]),
  dagenhamAndRedbridge: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Dagenham_%26_Redbridge_F.C.',
      'Used for Dagenham & Redbridge formation from Dagenham and Redbridge Forest.'
    ),
  ]),
  stevenage: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Stevenage_F.C.',
      'Used for Stevenage Borough dropping Borough from the club name in June 2010.'
    ),
  ]),
  teamBath: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Team_Bath_F.C.',
      'Used for Team Bath disbanding after promotion eligibility decision.'
    ),
  ]),
  telfordUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Telford_United_F.C.',
      'Used for Telford United winding-up and AFC Telford United successor context.'
    ),
  ]),
  afcTelfordUnited: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/AFC_Telford_United',
      'Used for AFC Telford United formation after Telford United folded.'
    ),
  ]),
  vauxhallMotors: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Vauxhall_Motors_F.C.',
      'Used for current lower-division status after resigning from the Conference.'
    ),
  ]),
  worcesterCity: Object.freeze([
    wikipediaClubSource(
      'https://en.wikipedia.org/wiki/Worcester_City_F.C.',
      'Used for current lower-division status and tracked coverage context.'
    ),
  ]),
});

export const CLUB_LIFECYCLE_RULES = Object.freeze([
  Object.freeze({
    clubKey: 'accrington',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Folded after leaving the Football League.',
      sourceRefs: CLUB_SOURCE_REFS.accrington,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1892,
        label: 'Resigned from the Football League rather than play in the Second Division.',
        sourceRefs: CLUB_SOURCE_REFS.accrington,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1895,
        date: '1896-01-14',
        label: 'Folded after financial problems outside the Football League.',
        sourceRefs: CLUB_SOURCE_REFS.accrington,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'accrington stanley 1891',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel: 'Resigned from the Football League in 1962 and went into liquidation in 1966.',
      sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1961,
        date: '1962-03-11',
        label: 'Resigned from the Football League midway through the 1961-62 season.',
        sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1965,
        label: 'Went into liquidation in 1966.',
        sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'darwen',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'The original Darwen club was wound up in 2009.',
      sourceRefs: CLUB_SOURCE_REFS.darwen1870,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2008,
        date: '2009-05-14',
        label: 'The original Darwen club was wound up in the High Court.',
        sourceRefs: CLUB_SOURCE_REFS.darwen1870,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2009,
        label: 'A successor club, A.F.C. Darwen, was formed soon after.',
        sourceRefs: CLUB_SOURCE_REFS.darwen1870,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'bury',
    status: Object.freeze({
      current: 'historical',
      reason: 'expelled',
      reasonLabel:
        'Expelled from the EFL in 2019; later Bury football continued outside tracked league coverage.',
      sourceRefs: CLUB_SOURCE_REFS.bury,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'expelled',
        season: 2019,
        date: '2019-08-27',
        label: 'Expelled from the English Football League after a takeover collapsed.',
        sourceRefs: CLUB_SOURCE_REFS.bury,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'bradford park avenue',
    status: Object.freeze({
      current: 'historical',
      reason: 'liquidated',
      reasonLabel:
        'Left the Football League in 1970, went into liquidation in 1974, and continued through same-name revived club eras.',
      sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'ceasedLeagueParticipation',
        season: 1969,
        label: 'Replaced in the Football League by Cambridge United in 1970.',
        sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1973,
        date: '1974-05-03',
        label: 'Went into liquidation after leaving the Football League.',
        sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1974,
        label: 'Immediately re-formed as a Sunday league club.',
        sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
      }),
      lifecycleEvent({
        type: 'returnedToGround',
        season: 1987,
        label: 'The revived club played a full season at the renovated Park Avenue ground.',
        sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'wimbledon',
    status: Object.freeze({
      current: 'relocated',
      reason: 'relocated',
      reasonLabel:
        'Relocated to Milton Keynes and became Milton Keynes Dons; supporters founded AFC Wimbledon.',
      sourceRefs: CLUB_SOURCE_REFS.wimbledon,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'relocated',
        season: 2002,
        date: '2002-05-28',
        label: 'The FA approved Wimbledon F.C. relocating to Milton Keynes.',
        sourceRefs: CLUB_SOURCE_REFS.wimbledon,
      }),
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2002,
        label: 'AFC Wimbledon was founded by supporters opposed to the relocation.',
        sourceRefs: CLUB_SOURCE_REFS.afcWimbledon,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2004,
        label: 'The relocated club adopted the Milton Keynes Dons name.',
        sourceRefs: CLUB_SOURCE_REFS.miltonKeynesDons,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'afc wimbledon',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2002,
        label:
          'Founded by former Wimbledon supporters after Wimbledon F.C. was allowed to relocate.',
        sourceRefs: CLUB_SOURCE_REFS.afcWimbledon,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'milton keynes dons',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'relocated',
        season: 2004,
        label:
          'Formed under the Milton Keynes Dons name following Wimbledon F.C. relocating to Milton Keynes.',
        sourceRefs: CLUB_SOURCE_REFS.miltonKeynesDons,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leeds city',
    status: Object.freeze({
      current: 'defunct',
      reason: 'expelled',
      reasonLabel: 'Expelled from the Football League and dissolved in 1919.',
      sourceRefs: CLUB_SOURCE_REFS.leedsCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'expelled',
        season: 1919,
        label: 'Expelled from the Football League eight games into the 1919-20 season.',
        sourceRefs: CLUB_SOURCE_REFS.leedsCity,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1919,
        label: 'Dissolved after an FA inquiry into financial irregularities.',
        sourceRefs: CLUB_SOURCE_REFS.leedsCity,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'aldershot',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Resigned from the Football League and was wound up during the 1991-92 season.',
      sourceRefs: CLUB_SOURCE_REFS.aldershot,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1991,
        label: 'Resigned from the Football League during the 1991-92 season.',
        sourceRefs: CLUB_SOURCE_REFS.aldershot,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1991,
        label: 'Wound up in the High Court in March 1992.',
        sourceRefs: CLUB_SOURCE_REFS.aldershot,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'aldershot town',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 1992,
        label: 'Founded after the closure of Aldershot F.C.',
        sourceRefs: CLUB_SOURCE_REFS.aldershotTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'chester city',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Expelled from the Conference and wound up in March 2010.',
      sourceRefs: CLUB_SOURCE_REFS.chesterCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'expelled',
        season: 2009,
        label: 'Expelled from the Conference with results expunged.',
        sourceRefs: CLUB_SOURCE_REFS.chesterCity,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 2009,
        date: '2010-03-10',
        label: 'Formally wound up in the High Court.',
        sourceRefs: CLUB_SOURCE_REFS.chesterCity,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'chester',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2010,
        label: 'Reformed after the liquidation of Chester City.',
        sourceRefs: CLUB_SOURCE_REFS.chester,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'newport county 1912',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'The original Newport County club folded in 1989 and was reformed by supporters.',
      sourceRefs: CLUB_SOURCE_REFS.newportCounty,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1988,
        label: 'The original club went out of business in 1989.',
        sourceRefs: CLUB_SOURCE_REFS.newportCounty,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1989,
        label: 'Reformed by supporters in June 1989.',
        sourceRefs: CLUB_SOURCE_REFS.newportCounty,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'newport county',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'reformed',
        season: 1989,
        label: 'Reformed by supporters after the original Newport County folded.',
        sourceRefs: CLUB_SOURCE_REFS.newportCounty,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'maidstone united 1897',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel: 'Resigned from the Football League and went into liquidation in 1992.',
      sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1992,
        date: '1992-08-17',
        label: 'Resigned from the Football League before playing a 1992-93 league fixture.',
        sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1992,
        label: 'Went into liquidation after being unable to guarantee its fixtures.',
        sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'sunderland albion',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1892 after leaving the Football Alliance/Northern League record.',
      sourceRefs: CLUB_SOURCE_REFS.sunderlandAlbion,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1891,
        label: 'Dissolved in 1892.',
        sourceRefs: CLUB_SOURCE_REFS.sunderlandAlbion,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'birmingham st georges',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1892 after its Football Alliance period.',
      sourceRefs: CLUB_SOURCE_REFS.birminghamStGeorges,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1891,
        label: 'Dissolved in 1892.',
        sourceRefs: CLUB_SOURCE_REFS.birminghamStGeorges,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'bootle',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel:
        'The original Bootle club resigned from the Football League and went into liquidation in 1893; the modern Bootle is a separate later club.',
      sourceRefs: CLUB_SOURCE_REFS.bootle1879,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1892,
        label: 'Resigned after one Football League season.',
        sourceRefs: CLUB_SOURCE_REFS.bootle1879,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1893,
        date: '1893-08-28',
        label: 'Passed a resolution to enter liquidation before the 1893-94 FA Cup tie.',
        sourceRefs: CLUB_SOURCE_REFS.bootle1879,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rotherham town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'The original 1878 Rotherham Town club failed to apply for re-election and folded in 1896.',
      sourceRefs: CLUB_SOURCE_REFS.rotherhamTown1878,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1895,
        label: 'Folded after failing to apply for re-election at the end of the 1895-96 season.',
        sourceRefs: CLUB_SOURCE_REFS.rotherhamTown1878,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'merthyr town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Metadata spans the Football League-era Merthyr Town, Merthyr Tydfil, and the reformed Merthyr Town successor lineage.',
      sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1934,
        label: 'Original Merthyr Town ceased playing in 1934.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1945,
        label: 'The club re-emerged as Merthyr Tydfil in 1945.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
      }),
      lifecycleEvent({
        type: 'liquidated',
        season: 2010,
        label: 'Merthyr Tydfil was liquidated in 2010.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2010,
        label: 'A new club was formed under the Merthyr Town name in 2010.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'burton wanderers',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Burton Swifts in 1901 to form Burton United.',
      sourceRefs: CLUB_SOURCE_REFS.burtonWanderers,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1901,
        label: 'Merged with Burton Swifts to form Burton United.',
        sourceRefs: CLUB_SOURCE_REFS.burtonWanderers,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'new brighton tower',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Disbanded in 1901 after three Football League seasons.',
      sourceRefs: CLUB_SOURCE_REFS.newBrightonTower,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1901,
        label: 'Disbanded in the summer of 1901.',
        sourceRefs: CLUB_SOURCE_REFS.newBrightonTower,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'burton united',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel:
        'Formed from Burton Swifts and Burton Wanderers, played its last competitive season in 1910, and legally ended in a 1924 merger with Burton All Saints.',
      sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1901,
        label: 'Formed by a merger of Burton Swifts and Burton Wanderers.',
        sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
      }),
      lifecycleEvent({
        type: 'notReElected',
        season: 1906,
        label: 'Failed to win re-election to the Football League after the 1906-07 season.',
        sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1910,
        label:
          'Played its last competitive season in 1910 before later joining the Burton All Saints lineage.',
        sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1924,
        label: 'Merged with Burton All Saints, legally ending Burton United.',
        sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'chesterfield town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel:
        'Failed to gain re-election to the Football League in 1909 and entered liquidation in 1915; Chesterfield was reformed in 1919.',
      sourceRefs: CLUB_SOURCE_REFS.chesterfield,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'notReElected',
        season: 1908,
        label:
          'Failed to gain re-election to the Football League and returned to the Midland League.',
        sourceRefs: CLUB_SOURCE_REFS.chesterfield,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1914,
        label: 'Entered liquidation in 1915.',
        sourceRefs: CLUB_SOURCE_REFS.chesterfield,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1919,
        label: 'Reformed as Chesterfield Municipal in April 1919.',
        sourceRefs: CLUB_SOURCE_REFS.chesterfield,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1920,
        label: 'Renamed Chesterfield F.C. in December 1920.',
        sourceRefs: CLUB_SOURCE_REFS.chesterfield,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'middlesbrough ironopolis',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1894 after its single Football League season.',
      sourceRefs: CLUB_SOURCE_REFS.middlesbroughIronopolis,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1894,
        label: 'Dissolved in 1894.',
        sourceRefs: CLUB_SOURCE_REFS.middlesbroughIronopolis,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'loughborough',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1900 after leaving the Football League.',
      sourceRefs: CLUB_SOURCE_REFS.loughborough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1900,
        label: 'Dissolved in 1900.',
        sourceRefs: CLUB_SOURCE_REFS.loughborough,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'burton swifts',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Burton Wanderers in 1901 to form Burton United.',
      sourceRefs: CLUB_SOURCE_REFS.burtonSwifts,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1901,
        label: 'Merged with Burton Wanderers to form Burton United.',
        sourceRefs: CLUB_SOURCE_REFS.burtonSwifts,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rotherham county',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel:
        'Merged with the later Rotherham Town (1899), not the earlier Football League Rotherham Town, in 1925 to form Rotherham United.',
      sourceRefs: Object.freeze([
        ...CLUB_SOURCE_REFS.rotherhamCounty,
        ...CLUB_SOURCE_REFS.rotherhamTown1899,
      ]),
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1925,
        label: 'Merged with the later Rotherham Town (1899) into Rotherham United in 1925.',
        sourceRefs: Object.freeze([
          ...CLUB_SOURCE_REFS.rotherhamCounty,
          ...CLUB_SOURCE_REFS.rotherhamTown1899,
        ]),
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'aberdare athletic',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1928 after losing its Football League place.',
      sourceRefs: CLUB_SOURCE_REFS.aberdareAthletic,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1928,
        label: 'Dissolved in 1928.',
        sourceRefs: CLUB_SOURCE_REFS.aberdareAthletic,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'thames',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1932 after leaving the Football League.',
      sourceRefs: CLUB_SOURCE_REFS.thames,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1932,
        label: 'Dissolved in 1932.',
        sourceRefs: CLUB_SOURCE_REFS.thames,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'wigan borough',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 1931 after resigning from the Football League.',
      sourceRefs: CLUB_SOURCE_REFS.wiganBorough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 1931,
        label: 'Resigned from the Football League during the 1931-32 season.',
        sourceRefs: CLUB_SOURCE_REFS.wiganBorough,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1931,
        label: 'Dissolved in 1931.',
        sourceRefs: CLUB_SOURCE_REFS.wiganBorough,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'salisbury city',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 2014 after leaving the tracked league record.',
      sourceRefs: CLUB_SOURCE_REFS.salisburyCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2014,
        label: 'Dissolved in 2014.',
        sourceRefs: CLUB_SOURCE_REFS.salisburyCity,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'north ferriby united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved in 2019 after leaving the tracked league record.',
      sourceRefs: CLUB_SOURCE_REFS.northFerribyUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2019,
        label: 'Dissolved in 2019.',
        sourceRefs: CLUB_SOURCE_REFS.northFerribyUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'macclesfield town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Wound up in September 2020 after leaving the EFL.',
      sourceRefs: CLUB_SOURCE_REFS.macclesfieldTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2020,
        date: '2020-09-16',
        label: 'Wound up in September 2020.',
        sourceRefs: CLUB_SOURCE_REFS.macclesfieldTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'farsley celtic',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Folded in 2010, reformed as Farsley AFC, returned to the Farsley Celtic name in 2015, and dissolved in December 2025.',
      sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2010,
        label: 'Folded in 2010.',
        sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2010,
        label: 'Reformed as Farsley AFC.',
        sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2015,
        label: 'Returned to the Farsley Celtic name in 2015.',
        sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
      }),
      lifecycleEvent({
        type: 'withdrew',
        season: 2025,
        label: 'Resigned from the Northern Counties East League before liquidation.',
        sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2025,
        date: '2025-12-18',
        label: 'Dissolved in December 2025.',
        sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'addlestone and weybridge town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Founded as Addlestone, renamed in 1980, and dissolved in 1985.',
      sourceRefs: CLUB_SOURCE_REFS.addlestoneAndWeybridgeTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1980,
        label: 'Adopted the Addlestone & Weybridge Town name in 1980.',
        sourceRefs: CLUB_SOURCE_REFS.addlestoneAndWeybridgeTown,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1984,
        date: '1985-04-27',
        label: 'Ceased after the 1984-85 season, playing its last match in April 1985.',
        sourceRefs: CLUB_SOURCE_REFS.addlestoneAndWeybridgeTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'alvechurch',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Folded in 1993, re-established as Alvechurch Villa in 1994, and returned to the Alvechurch name in 1996.',
      sourceRefs: CLUB_SOURCE_REFS.alvechurch,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1993,
        label: 'Folded in 1993.',
        sourceRefs: CLUB_SOURCE_REFS.alvechurch,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1994,
        label: 'Re-established as Alvechurch Villa in 1994.',
        sourceRefs: CLUB_SOURCE_REFS.alvechurch,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1996,
        label: 'Returned to the Alvechurch name in 1996.',
        sourceRefs: CLUB_SOURCE_REFS.alvechurch,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'andover',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Wound up and resigned from the Southern League in July 2011.',
      sourceRefs: CLUB_SOURCE_REFS.andover,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2011,
        label: 'Formally wound up and resigned from the Southern League in July 2011.',
        sourceRefs: CLUB_SOURCE_REFS.andover,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2011,
        label: 'Andover Lions was formed after Andover folded.',
        sourceRefs: CLUB_SOURCE_REFS.andover,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ashford united',
    status: Object.freeze({
      current: 'active',
      reason: 'phoenix-club-active',
      reasonLabel:
        'Ashford United was formed in 2011 as a phoenix club after Ashford Town entered financial ruin.',
      sourceRefs: CLUB_SOURCE_REFS.ashfordUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2010,
        label: 'Ashford Town ended after financial ruin.',
        sourceRefs: CLUB_SOURCE_REFS.ashfordUnited,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2011,
        label: 'Ashford United was formed as a phoenix club.',
        sourceRefs: CLUB_SOURCE_REFS.ashfordUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'atherstone town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Atherstone United folded during the 2003-04 season and was reformed as Atherstone Town.',
      sourceRefs: CLUB_SOURCE_REFS.atherstoneTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2003,
        label: 'Atherstone United folded midway through the 2003-04 season.',
        sourceRefs: CLUB_SOURCE_REFS.atherstoneTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2004,
        label: 'The club was reformed under the Atherstone Town name.',
        sourceRefs: CLUB_SOURCE_REFS.atherstoneTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'baldock town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'The original club folded in 2001 and the current Baldock Town was established in 2003.',
      sourceRefs: CLUB_SOURCE_REFS.baldockTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2001,
        label: 'The original Baldock Town left the league and folded after the 2000-01 season.',
        sourceRefs: CLUB_SOURCE_REFS.baldockTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2003,
        label: 'The current club was established in 2003.',
        sourceRefs: CLUB_SOURCE_REFS.baldockTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'bamber bridge',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bamberBridge,
  }),
  Object.freeze({
    clubKey: 'barking',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Merged into Barking & East Ham United in 2001, then Barking was re-established in 2006.',
      sourceRefs: CLUB_SOURCE_REFS.barking,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2001,
        label: 'Merged with East Ham United to form Barking & East Ham United.',
        sourceRefs: CLUB_SOURCE_REFS.barking,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2006,
        label: 'Barking was re-established after Barking & East Ham United folded.',
        sourceRefs: CLUB_SOURCE_REFS.barking,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'grantham town',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Renamed from Grantham in 1987 and currently active below current tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.granthamTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1987,
        label: 'Renamed from Grantham to Grantham Town in 1987.',
        sourceRefs: CLUB_SOURCE_REFS.granthamTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'south liverpool',
    status: Object.freeze({
      current: 'active',
      reason: 'phoenix-club-active',
      reasonLabel:
        'The limited company folded after the 1990-91 season and South Liverpool later continued under its own name.',
      sourceRefs: CLUB_SOURCE_REFS.southLiverpool,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1990,
        label: 'The limited company folded after the 1990-91 season.',
        sourceRefs: CLUB_SOURCE_REFS.southLiverpool,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1991,
        label: 'A committee took over the South Liverpool name after the limited company folded.',
        sourceRefs: CLUB_SOURCE_REFS.southLiverpool,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'barry town united',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Cymru Premier, outside current tracked English coverage.',
    sourceRefs: CLUB_SOURCE_REFS.barryTownUnited,
  }),
  statusOnlyRule({
    clubKey: 'bashley',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Wessex League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bashley,
  }),
  Object.freeze({
    clubKey: 'bedworth united',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'A replacement Bedworth United club took over from Bedworth Town in 1968 and remains active below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.bedworthUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1968,
        label: 'Bedworth Town folded in 1968.',
        sourceRefs: CLUB_SOURCE_REFS.bedworthUnited,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1968,
        label: 'A replacement club was formed under the Bedworth United name.',
        sourceRefs: CLUB_SOURCE_REFS.bedworthUnited,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'bishop auckland',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in Northern League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bishopAuckland,
  }),
  Object.freeze({
    clubKey: 'bridgend town',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Bryntirion Athletic in 2013 to form Pen-y-Bont.',
      sourceRefs: CLUB_SOURCE_REFS.bridgendTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2013,
        label: 'Merged with Bryntirion Athletic to form Pen-y-Bont.',
        sourceRefs: CLUB_SOURCE_REFS.bridgendTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'bridlington town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One East, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bridlingtonTown,
  }),
  statusOnlyRule({
    clubKey: 'caernarfon town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Cymru Premier, outside current tracked English coverage.',
    sourceRefs: CLUB_SOURCE_REFS.caernarfonTown,
  }),
  Object.freeze({
    clubKey: 'canterbury city',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel: 'The 1947 Canterbury City folded in 2001 and the club was reformed in 2007.',
      sourceRefs: CLUB_SOURCE_REFS.canterburyCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2001,
        label: 'Folded after eviction from Kingsmead Stadium.',
        sourceRefs: CLUB_SOURCE_REFS.canterburyCity,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2007,
        label: 'Reformed as a community interest company.',
        sourceRefs: CLUB_SOURCE_REFS.canterburyCity,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'chertsey town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.chertseyTown,
  }),
  statusOnlyRule({
    clubKey: 'clevedon town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Western League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.clevedonTown,
  }),
  Object.freeze({
    clubKey: 'colne dynamoes',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Denied promotion to the Football Conference on ground grading and dissolved in summer 1990.',
      sourceRefs: CLUB_SOURCE_REFS.colneDynamoes,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'deniedPromotion',
        season: 1989,
        label:
          'Denied promotion to the Football Conference after winning the Northern Premier League.',
        sourceRefs: CLUB_SOURCE_REFS.colneDynamoes,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1990,
        label: 'Dissolved in summer 1990.',
        sourceRefs: CLUB_SOURCE_REFS.colneDynamoes,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'croydon',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern Counties East League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.croydon,
  }),
  Object.freeze({
    clubKey: 'dorking',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Closed in 2017 after a period of ground and financial difficulties.',
      sourceRefs: CLUB_SOURCE_REFS.dorking,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2016,
        label: 'Announced closure in February 2017.',
        sourceRefs: CLUB_SOURCE_REFS.dorking,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'dover',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'Dover F.C. folded in 1983 and Dover Athletic took its place in the Southern League.',
      sourceRefs: CLUB_SOURCE_REFS.dover,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1983,
        label: 'Dover F.C. folded due to debts.',
        sourceRefs: CLUB_SOURCE_REFS.dover,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 1983,
        label: "Dover Athletic was formed and took Dover F.C.'s Southern League place.",
        sourceRefs: CLUB_SOURCE_REFS.dover,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'dudley town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel: 'Closed in 1997 during financial difficulties and was reformed later that year.',
      sourceRefs: CLUB_SOURCE_REFS.dudleyTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1997,
        label: 'Closed after resigning from the Southern League.',
        sourceRefs: CLUB_SOURCE_REFS.dudleyTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1997,
        label: 'Reformed and accepted into the West Midlands (Regional) League.',
        sourceRefs: CLUB_SOURCE_REFS.dudleyTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'dunstable town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Dunstable folded during 1975-76, was re-established after a 1994 fold, and dissolved in 2026.',
      sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1975,
        label: 'Huge debts caused Dunstable Town to fold midway through the 1975-76 season.',
        sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 1975,
        label: 'A new club under the Dunstable name took over the fixtures.',
        sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1994,
        label: 'Folded after the 1993-94 season.',
        sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1998,
        label: 'Re-established in 1998.',
        sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2025,
        label: 'Dissolved in 2026.',
        sourceRefs: CLUB_SOURCE_REFS.dunstableTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'emley',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'The original Emley relocated and became Wakefield, which disbanded in 2014; AFC Emley was established in 2005 and later took the Emley name.',
      sourceRefs: CLUB_SOURCE_REFS.emley,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'relocated',
        season: 2000,
        label: 'The original Emley club relocated to Belle Vue in Wakefield.',
        sourceRefs: CLUB_SOURCE_REFS.emley,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2002,
        label: 'The relocated club was renamed Wakefield & Emley.',
        sourceRefs: CLUB_SOURCE_REFS.emley,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2005,
        label: 'Supporters established AFC Emley after the reserve team in Emley was disbanded.',
        sourceRefs: CLUB_SOURCE_REFS.emley,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2014,
        label: 'Wakefield disbanded in 2014.',
        sourceRefs: CLUB_SOURCE_REFS.emley,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2019,
        label: 'AFC Emley was renamed Emley A.F.C. from the 2019-20 season.',
        sourceRefs: CLUB_SOURCE_REFS.emley,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leicester united',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Enderby Town became Leicester United, was wound up in 1996, and the Leicester United name was revived in 2023.',
      sourceRefs: CLUB_SOURCE_REFS.leicesterUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1983,
        label: 'Enderby Town became Leicester United.',
        sourceRefs: CLUB_SOURCE_REFS.leicesterUnited,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1996,
        label: 'Leicester United was wound up in 1996.',
        sourceRefs: CLUB_SOURCE_REFS.leicesterUnited,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2023,
        label: 'Leicester United was revived in March 2023.',
        sourceRefs: CLUB_SOURCE_REFS.leicesterUnited,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'epsom and ewell',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Combined Counties League Premier Division South, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.epsomAndEwell,
  }),
  statusOnlyRule({
    clubKey: 'fareham town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Wessex League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.farehamTown,
  }),
  Object.freeze({
    clubKey: 'fleetwood town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Wikipedia treats the current Fleetwood Town as the 1997 reformation after the earlier Fleetwood Town folded.',
      sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1976,
        label: 'Fleetwood folded in 1976.',
        sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1977,
        label: 'The club reformed as Fleetwood Town.',
        sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1997,
        label: 'That Fleetwood Town incarnation folded in 1997.',
        sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1997,
        label: 'The current club came into existence as Fleetwood Wanderers.',
        sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2002,
        label: 'Fleetwood Wanderers/Fleetwood Freeport changed name to Fleetwood Town.',
        sourceRefs: CLUB_SOURCE_REFS.fleetwoodTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'folkestone',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'Folkestone/Folkestone & Shepway folded in 1990; Folkestone Invicta is a separate spiritual successor.',
      sourceRefs: CLUB_SOURCE_REFS.folkestone,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1974,
        label: 'Folkestone changed name to Folkestone & Shepway.',
        sourceRefs: CLUB_SOURCE_REFS.folkestone,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1980,
        label: 'The Shepway element was dropped from the club name.',
        sourceRefs: CLUB_SOURCE_REFS.folkestone,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1990,
        label: 'Folkestone folded in 1990.',
        sourceRefs: CLUB_SOURCE_REFS.folkestone,
      }),
      lifecycleEvent({
        type: 'spiritualSuccessor',
        season: 1991,
        label:
          'Folkestone Invicta took over Cheriton Road and is described as the spiritual successor.',
        sourceRefs: Object.freeze([
          ...CLUB_SOURCE_REFS.folkestone,
          ...CLUB_SOURCE_REFS.folkestoneInvicta,
        ]),
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'folkestone invicta',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in National League South, a level 6 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.folkestoneInvicta,
  }),
  Object.freeze({
    clubKey: 'goole town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'Folded in 1996 due to financial difficulties; Goole A.F.C. was formed in its place.',
      sourceRefs: CLUB_SOURCE_REFS.gooleTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1996,
        label: 'Folded at the end of the 1995-96 season due to financial difficulties.',
        sourceRefs: CLUB_SOURCE_REFS.gooleTown,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 1997,
        label: 'Goole A.F.C. was formed as a replacement for Goole Town.',
        sourceRefs: CLUB_SOURCE_REFS.gooleAfc,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'gresley rovers',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'Gresley Rovers liquidated in 2009, reformed as Gresley F.C., and later readopted the Gresley Rovers name.',
      sourceRefs: CLUB_SOURCE_REFS.gresleyRovers,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'liquidated',
        season: 2009,
        label: 'Gresley Rovers liquidated at the end of the 2008-09 season.',
        sourceRefs: CLUB_SOURCE_REFS.gresleyRovers,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2009,
        label: 'The club reformed as Gresley F.C.',
        sourceRefs: CLUB_SOURCE_REFS.gresleyRovers,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2020,
        label: 'Gresley F.C. readopted the Gresley Rovers name in July 2020.',
        sourceRefs: CLUB_SOURCE_REFS.gresleyRovers,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'halesowen town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.halesowenTown,
  }),
  Object.freeze({
    clubKey: 'hampton and richmond borough',
    status: Object.freeze({
      current: 'active',
      reason: 'possibly-missing-from-current-data',
      reasonLabel:
        'Wikipedia lists the club in National League South, a level 6 league inside tracked but sparse coverage.',
      sourceRefs: CLUB_SOURCE_REFS.hamptonAndRichmondBorough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1999,
        label: 'Hampton changed name to Hampton & Richmond Borough.',
        sourceRefs: CLUB_SOURCE_REFS.hamptonAndRichmondBorough,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'harlow town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Spartan South Midlands League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.harlowTown,
  }),
  statusOnlyRule({
    clubKey: 'harrow borough',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League South Central Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.harrowBorough,
  }),
  Object.freeze({
    clubKey: 'hastings united 1948',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'The original Hastings United club folded in 1985 due to financial problems.',
      sourceRefs: CLUB_SOURCE_REFS.hastingsUnited1948,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 1984,
        label: 'Folded in 1985 due to financial problems.',
        sourceRefs: CLUB_SOURCE_REFS.hastingsUnited1948,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hastings united',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'The current club changed from Hastings Town to Hastings United in 2002 and Wikipedia lists it in the Isthmian League South East Division, below current tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.hastingsUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1976,
        label: 'Hastings changed name to Hastings Town.',
        sourceRefs: CLUB_SOURCE_REFS.hastingsUnited,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2002,
        label: 'Hastings Town changed name to Hastings United before the 2002-03 season.',
        sourceRefs: CLUB_SOURCE_REFS.hastingsUnited,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'hendon',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League South Central Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hendon,
  }),
  statusOnlyRule({
    clubKey: 'heybridge swifts',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Essex Senior League, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.heybridgeSwifts,
  }),
  Object.freeze({
    clubKey: 'hillingdon borough',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Founded as Yiewsley, renamed Hillingdon Borough, wound up in 1983, reformed in 1990, and dissolved in 2026.',
      sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1965,
        label: 'Yiewsley changed name to Hillingdon Borough.',
        sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 1983,
        label: 'The original club was wound up and Leas Stadium was sold.',
        sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1985,
        label: 'Hillingdon merged with Burnham to form Burnham & Hillingdon.',
        sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1990,
        label: 'Hillingdon Borough was reformed and joined the Spartan League.',
        sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2025,
        label: 'The reformed Hillingdon Borough folded in 2026.',
        sourceRefs: CLUB_SOURCE_REFS.hillingdonBorough,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'hitchin town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hitchinTown,
  }),
  Object.freeze({
    clubKey: 'hounslow',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Renamed from Hounslow Town in 1966 and merged with Feltham in 1991.',
      sourceRefs: CLUB_SOURCE_REFS.hounslow,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1966,
        label: 'Hounslow Town was renamed Hounslow.',
        sourceRefs: CLUB_SOURCE_REFS.hounslow,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1991,
        label: 'Merged with Feltham to form Feltham & Hounslow Borough.',
        sourceRefs: CLUB_SOURCE_REFS.hounslow,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hornchurch',
    status: Object.freeze({
      current: 'active',
      reason: 'possibly-missing-from-current-data',
      reasonLabel:
        'Wikipedia lists the club in the National League, a level 5 league inside tracked but sparse coverage.',
      sourceRefs: CLUB_SOURCE_REFS.hornchurch,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2004,
        label: 'The previous Hornchurch club folded at the end of the 2004-05 season.',
        sourceRefs: CLUB_SOURCE_REFS.hornchurch,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2005,
        label: 'The club was quickly reformed as AFC Hornchurch.',
        sourceRefs: CLUB_SOURCE_REFS.hornchurch,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2019,
        label: 'AFC Hornchurch returned to the Hornchurch name after the 2018-19 season.',
        sourceRefs: CLUB_SOURCE_REFS.hornchurch,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'leamington',
    status: Object.freeze({
      current: 'active',
      reason: 'possibly-missing-from-current-data',
      reasonLabel:
        'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
      sourceRefs: CLUB_SOURCE_REFS.leamington,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1984,
        label: 'AP Leamington dropped the AP prefix during the 1984-85 season.',
        sourceRefs: CLUB_SOURCE_REFS.leamington,
      }),
      lifecycleEvent({
        type: 'abeyance',
        season: 1987,
        label: 'The club went into abeyance at the end of the 1987-88 season.',
        sourceRefs: CLUB_SOURCE_REFS.leamington,
      }),
      lifecycleEvent({
        type: 'reactivated',
        season: 2000,
        label: 'The club was reactivated in 2000.',
        sourceRefs: CLUB_SOURCE_REFS.leamington,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'ashton united',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.ashtonUnited,
  }),
  statusOnlyRule({
    clubKey: 'aylesbury united',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Division One Central, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.aylesburyUnited,
  }),
  Object.freeze({
    clubKey: 'bangor city',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'The original Bangor City club withdrew from Cymru North in 2021-22 and was dissolved by compulsory strike-off in January 2025.',
      sourceRefs: CLUB_SOURCE_REFS.bangorCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'withdrew',
        season: 2021,
        date: '2022-02-18',
        label: 'Withdrew from Cymru North and had its 2021-22 results expunged.',
        sourceRefs: CLUB_SOURCE_REFS.bangorCity,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2025,
        date: '2025-01-05',
        label: 'Dissolved following compulsory strike-off.',
        sourceRefs: CLUB_SOURCE_REFS.bangorCity,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'basingstoke town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.basingstokeTown,
  }),
  statusOnlyRule({
    clubKey: 'bognor regis town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League South Central Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bognorRegisTown,
  }),
  Object.freeze({
    clubKey: 'bromsgrove rovers',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Went into administration during 2009-10, was expelled from the Southern League in August 2010, and subsequently dissolved.',
      sourceRefs: CLUB_SOURCE_REFS.bromsgroveRovers,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'administration',
        season: 2009,
        label: 'Went into administration during the 2009-10 season.',
        sourceRefs: CLUB_SOURCE_REFS.bromsgroveRovers,
      }),
      lifecycleEvent({
        type: 'expelled',
        season: 2010,
        date: '2010-08-11',
        label: 'Expelled from the Southern League after being unable to show a ground to play at.',
        sourceRefs: CLUB_SOURCE_REFS.bromsgroveRovers,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2010,
        label: 'Dissolved after expulsion from the Southern League.',
        sourceRefs: CLUB_SOURCE_REFS.bromsgroveRovers,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'bromsgrove sporting',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2009,
        label:
          'Founded by a supporters consortium after Bromsgrove Rovers went into administration.',
        sourceRefs: CLUB_SOURCE_REFS.bromsgroveSporting,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'burscough',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the North West Counties League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.burscough,
  }),
  statusOnlyRule({
    clubKey: 'cambridge city',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League North Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.cambridgeCity,
  }),
  statusOnlyRule({
    clubKey: 'carshalton athletic',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.carshaltonAthletic,
  }),
  statusOnlyRule({
    clubKey: 'colwyn bay',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Cymru Premier, outside current tracked English league coverage.',
    sourceRefs: CLUB_SOURCE_REFS.colwynBay,
  }),
  statusOnlyRule({
    clubKey: 'corby town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One Midlands, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.corbyTown,
  }),
  Object.freeze({
    clubKey: 'dagenham',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Redbridge Forest in 1992 to form Dagenham & Redbridge.',
      sourceRefs: CLUB_SOURCE_REFS.dagenham,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1992,
        label: 'Merged with Redbridge Forest to form Dagenham & Redbridge.',
        sourceRefs: CLUB_SOURCE_REFS.dagenham,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'dorchester town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia records relegation to Southern League Division One South after 2025-26, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.dorchesterTown,
  }),
  Object.freeze({
    clubKey: 'droylsden',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Wikipedia records Droylsden returning to the pyramid and reaching the North West Counties League Premier Division, below current tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.droylsden,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'withdrew',
        season: 2020,
        date: '2020-08-06',
        label:
          'Withdrew from the Northern Premier League citing the impact of the COVID-19 pandemic.',
        sourceRefs: CLUB_SOURCE_REFS.droylsden,
      }),
      lifecycleEvent({
        type: 'inactive',
        season: 2021,
        date: '2021-05-26',
        label: 'Announced it would not field a team for the 2021-22 season.',
        sourceRefs: CLUB_SOURCE_REFS.droylsden,
      }),
      lifecycleEvent({
        type: 'reactivated',
        season: 2023,
        label: 'Returned to the football pyramid for the 2023-24 season.',
        sourceRefs: CLUB_SOURCE_REFS.droylsden,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'east thurrock united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel:
        'Placed into liquidation on 1 September 2023; East Thurrock Community was formed as a phoenix club.',
      sourceRefs: CLUB_SOURCE_REFS.eastThurrockUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'liquidated',
        season: 2023,
        date: '2023-09-01',
        label: 'Placed into liquidation because of historic debts.',
        sourceRefs: CLUB_SOURCE_REFS.eastThurrockUnited,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2023,
        label: 'East Thurrock Community was formed as a phoenix club.',
        sourceRefs: CLUB_SOURCE_REFS.eastThurrockCommunity,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'eastwood town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Resigned from the Northern Premier League in February 2014 after financial and ground problems; Eastwood C.F.C. was formed after the club folded.',
      sourceRefs: CLUB_SOURCE_REFS.eastwoodTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 2013,
        date: '2014-02-24',
        label:
          'Resigned from the Northern Premier League after postponing five consecutive home games.',
        sourceRefs: CLUB_SOURCE_REFS.eastwoodTown,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2014,
        label: 'Folded after financial and ground problems.',
        sourceRefs: CLUB_SOURCE_REFS.eastwoodTown,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2014,
        label: 'Eastwood C.F.C. was formed following the demise of Eastwood Town.',
        sourceRefs: CLUB_SOURCE_REFS.eastwoodCfc,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'enfield',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'The original club liquidated in 2007 and reformed as Enfield 1893, later dropping the suffix; the current club plays below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.enfield,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2001,
        label:
          'Enfield Town was founded by Enfield Supporters Trust members as a fan-led breakaway.',
        sourceRefs: CLUB_SOURCE_REFS.enfieldTown,
      }),
      lifecycleEvent({
        type: 'liquidated',
        season: 2007,
        label: 'Liquidated due to debts owed to HMRC.',
        sourceRefs: CLUB_SOURCE_REFS.enfield,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2007,
        label: 'Reformed as Enfield 1893 after the liquidation.',
        sourceRefs: CLUB_SOURCE_REFS.enfield,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2019,
        label: 'Dropped the 1893 suffix and reverted to the Enfield name.',
        sourceRefs: CLUB_SOURCE_REFS.enfield,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'fc united of manchester',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.fcUnitedOfManchester,
  }),
  statusOnlyRule({
    clubKey: 'frickley athletic',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Counties East League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.frickleyAthletic,
  }),
  statusOnlyRule({
    clubKey: 'gosport borough',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.gosportBorough,
  }),
  statusOnlyRule({
    clubKey: 'grays athletic',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League North Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.graysAthletic,
  }),
  statusOnlyRule({
    clubKey: 'hayes and yeading united',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League South Central Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
  }),
  statusOnlyRule({
    clubKey: 'hednesford town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia records promotion to National League North after the 2025-26 season, a level 6 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hednesfordTown,
  }),
  Object.freeze({
    clubKey: 'hinckley united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'Wound up in the High Court on 7 October 2013; Hinckley AFC was formed as a supporter-owned phoenix club.',
      sourceRefs: CLUB_SOURCE_REFS.hinckleyUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2013,
        date: '2013-10-07',
        label: 'Wound up in the High Court.',
        sourceRefs: CLUB_SOURCE_REFS.hinckleyUnited,
      }),
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2014,
        label: 'Hinckley AFC was formed by supporters of the dissolved club.',
        sourceRefs: CLUB_SOURCE_REFS.hinckleyAfc,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'histon',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the United Counties League Premier Division South, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.histon,
  }),
  statusOnlyRule({
    clubKey: 'hucknall town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the United Counties League, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hucknallTown,
  }),
  Object.freeze({
    clubKey: 'kings lynn',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        "Wound up in the High Court in November 2009 and re-formed as Lynn FC, later King's Lynn Town.",
      sourceRefs: CLUB_SOURCE_REFS.kingsLynn,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2009,
        date: '2009-11-25',
        label: 'Wound up at the High Court with debts of GBP77,000.',
        sourceRefs: CLUB_SOURCE_REFS.kingsLynn,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2010,
        label: "Re-formed as Lynn FC and later renamed King's Lynn Town.",
        sourceRefs: CLUB_SOURCE_REFS.kingsLynnTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'kingstonian',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League South Central Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.kingstonian,
  }),
  Object.freeze({
    clubKey: 'knowsley united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Founded as Kirkby Town, renamed Knowsley United in 1988, and dissolved in 1997.',
      sourceRefs: CLUB_SOURCE_REFS.knowsleyUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1988,
        label: 'Kirkby Town moved to Huyton and took the Knowsley United name.',
        sourceRefs: CLUB_SOURCE_REFS.knowsleyUnited,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1997,
        label: 'Knowsley United dissolved after the 1996-97 season.',
        sourceRefs: CLUB_SOURCE_REFS.knowsleyUnited,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'lancaster city',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.lancasterCity,
  }),
  statusOnlyRule({
    clubKey: 'leek town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.leekTown,
  }),
  Object.freeze({
    clubKey: 'leigh genesis',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Wikipedia records Leigh Genesis in the South Lancashire Counties Football League after the senior side folded and was later reintroduced, below current tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.leighGenesis,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2008,
        label: 'Leigh RMI changed name to Leigh Genesis in June 2008.',
        sourceRefs: CLUB_SOURCE_REFS.leighGenesis,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 2011,
        label:
          'The semi-professional senior side folded following relegation from the Northern Premier League.',
        sourceRefs: CLUB_SOURCE_REFS.leighGenesis,
      }),
      lifecycleEvent({
        type: 'reactivated',
        season: 2012,
        label: 'The senior team was reintroduced for the 2012-13 season.',
        sourceRefs: CLUB_SOURCE_REFS.leighGenesis,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'leatherhead',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.leatherhead,
  }),
  Object.freeze({
    clubKey: 'leyton',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Leyton-Wingate was a Leyton merger identity from 1975 to 1992; the Leyton continuation disbanded in 2011.',
      sourceRefs: CLUB_SOURCE_REFS.leyton,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1975,
        label: 'Leyton merged with Wingate to become Leyton-Wingate.',
        sourceRefs: CLUB_SOURCE_REFS.leyton,
      }),
      lifecycleEvent({
        type: 'split',
        season: 1992,
        label: 'Leyton and Wingate parted company and the club name reverted to Leyton.',
        sourceRefs: CLUB_SOURCE_REFS.leyton,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1995,
        label: 'Leyton merged with Walthamstow Pennant to become Leyton Pennant.',
        sourceRefs: CLUB_SOURCE_REFS.leyton,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 1997,
        label: 'The final Leyton incarnation began playing in 1997.',
        sourceRefs: CLUB_SOURCE_REFS.leyton,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2010,
        label: 'Withdrew from the Isthmian League in January 2011 and disbanded.',
        sourceRefs: CLUB_SOURCE_REFS.leyton,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'lewes',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.lewes,
  }),
  statusOnlyRule({
    clubKey: 'lowestoft town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League North Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.lowestoftTown,
  }),
  Object.freeze({
    clubKey: 'margate',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Wikipedia lists the club in the Isthmian League South East Division, below current tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.margate,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1981,
        label: 'Margate changed name to Thanet United.',
        sourceRefs: CLUB_SOURCE_REFS.margate,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1989,
        label: 'Thanet United reverted to the Margate name.',
        sourceRefs: CLUB_SOURCE_REFS.margate,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'marlow',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Division One Central, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.marlow,
  }),
  statusOnlyRule({
    clubKey: 'matlock town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One East, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.matlockTown,
  }),
  statusOnlyRule({
    clubKey: 'minehead',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in Somerset County League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.minehead,
  }),
  Object.freeze({
    clubKey: 'merthyr tydfil',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel: 'Liquidated in 2010 and reformed under the Merthyr Town name.',
      sourceRefs: CLUB_SOURCE_REFS.merthyrTydfil,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'liquidated',
        season: 2010,
        label: 'Liquidated in 2010.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTydfil,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2010,
        label: 'Reformed under the Merthyr Town name.',
        sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'molesey',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in Combined Counties League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.molesey,
  }),
  statusOnlyRule({
    clubKey: 'mossley',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One West, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.mossley,
  }),
  Object.freeze({
    clubKey: 'kendal town',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Founded as Netherfield, renamed Kendal Town in 2000, and currently active below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.kendalTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1998,
        label: 'Netherfield was renamed Netherfield Kendal.',
        sourceRefs: CLUB_SOURCE_REFS.kendalTown,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2000,
        label: 'Netherfield Kendal adopted the Kendal Town name.',
        sourceRefs: CLUB_SOURCE_REFS.kendalTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'milton keynes city',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Tracked rows refer to the first Milton Keynes City incarnation, formerly Bletchley Town, which wound up in 1985; a separate later same-name club folded in 2003.',
      sourceRefs: CLUB_SOURCE_REFS.miltonKeynesCity,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1974,
        label: 'Bletchley Town changed name to Milton Keynes City.',
        sourceRefs: CLUB_SOURCE_REFS.miltonKeynesCity,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1984,
        label: 'The first Milton Keynes City incarnation was wound up after the 1984-85 season.',
        sourceRefs: CLUB_SOURCE_REFS.miltonKeynesCity,
      }),
      lifecycleEvent({
        type: 'sameNameClubFolded',
        season: 2003,
        label: 'A separate later Milton Keynes City club folded in July 2003.',
        sourceRefs: CLUB_SOURCE_REFS.miltonKeynesCity,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'newport isle of wight',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists Newport (Isle of Wight) in Wessex League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.newportIsleOfWight,
  }),
  statusOnlyRule({
    clubKey: 'northwood',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in Combined Counties League Premier Division North, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.northwood,
  }),
  Object.freeze({
    clubKey: 'rhyl',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Withdrew from footballing activity in April 2020, was replaced by a phoenix club, and was formally dissolved in October 2021.',
      sourceRefs: CLUB_SOURCE_REFS.rhyl,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2019,
        label: 'Withdrew from footballing activity during the 2019-20 season.',
        sourceRefs: CLUB_SOURCE_REFS.rhyl,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2020,
        label: 'CPD Y Rhyl 1879 was formed as a phoenix club.',
        sourceRefs: CLUB_SOURCE_REFS.rhyl,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2021,
        date: '2021-10-05',
        label: 'The former Rhyl Football Club entity was formally dissolved.',
        sourceRefs: CLUB_SOURCE_REFS.rhyl,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'road-sea southampton',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Road-Sea/R.S. Southampton was disbanded in June 1987 after leaving the Wessex League.',
      sourceRefs: CLUB_SOURCE_REFS.roadSeaSouthampton,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1982,
        label: 'Road-Sea became known as R.S. Southampton after joining the Southern League.',
        sourceRefs: CLUB_SOURCE_REFS.roadSeaSouthampton,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 1987,
        label: 'The club was disbanded after the 1986-87 season.',
        sourceRefs: CLUB_SOURCE_REFS.roadSeaSouthampton,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rothwell town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Dissolved after the 2011-12 United Counties League season.',
      sourceRefs: CLUB_SOURCE_REFS.rothwellTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2012,
        label: 'The club dissolved after the 2011-12 season.',
        sourceRefs: CLUB_SOURCE_REFS.rothwellTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rushden town',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Irthlingborough Diamonds in 1992 to form Rushden & Diamonds.',
      sourceRefs: CLUB_SOURCE_REFS.rushdenTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1992,
        label: 'Merged with Irthlingborough Diamonds to form Rushden & Diamonds.',
        sourceRefs: CLUB_SOURCE_REFS.rushdenTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'shepshed dynamo',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Formerly Shepshed Charterhouse, restructured as Shepshed Dynamo in 1994, and currently active below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.shepshedDynamo,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1975,
        label: 'Shepshed Albion became Shepshed Charterhouse.',
        sourceRefs: CLUB_SOURCE_REFS.shepshedDynamo,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1992,
        label: 'Shepshed Charterhouse changed name back to Shepshed Albion.',
        sourceRefs: CLUB_SOURCE_REFS.shepshedDynamo,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 1994,
        label:
          'The club restructured with help from Loughborough Dynamo and adopted the Shepshed Dynamo name.',
        sourceRefs: CLUB_SOURCE_REFS.shepshedDynamo,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'sittingbourne',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Division One South-East, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.sittingbourne,
  }),
  Object.freeze({
    clubKey: 'solihull borough',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Moor Green in 2007 to form Solihull Moors.',
      sourceRefs: CLUB_SOURCE_REFS.solihullBorough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2007,
        date: '2007-06-01',
        label: 'Merged with Moor Green to form Solihull Moors.',
        sourceRefs: CLUB_SOURCE_REFS.solihullBorough,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'spennymoor united',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel:
        'Resigned during the 2004-05 season, folded, and was part of the 2005 Spennymoor Town merger/rebuild.',
      sourceRefs: CLUB_SOURCE_REFS.spennymoorUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'resigned',
        season: 2004,
        label: 'Resigned from the league after 33 games during the 2004-05 season.',
        sourceRefs: CLUB_SOURCE_REFS.spennymoorUnited,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 2005,
        label: 'The club folded in 2005.',
        sourceRefs: CLUB_SOURCE_REFS.spennymoorUnited,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 2005,
        label:
          'Spennymoor Town emerged from the Spennymoor United and Evenwood Town merger/rebuild.',
        sourceRefs: Object.freeze([
          ...CLUB_SOURCE_REFS.spennymoorUnited,
          ...CLUB_SOURCE_REFS.spennymoorTown,
        ]),
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'st leonards',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel:
        'Founded as STAMCO, later known as St. Leonards/St. Leonards Stamcroft, and folded during the 2003-04 season.',
      sourceRefs: CLUB_SOURCE_REFS.stLeonards,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1986,
        label: 'STAMCO adopted the St. Leonards Stamcroft name before later becoming St. Leonards.',
        sourceRefs: CLUB_SOURCE_REFS.stLeonards,
      }),
      lifecycleEvent({
        type: 'resigned',
        season: 2003,
        label: 'Resigned from the Southern League during the 2002-03 season.',
        sourceRefs: CLUB_SOURCE_REFS.stLeonards,
      }),
      lifecycleEvent({
        type: 'folded',
        season: 2003,
        label: 'Folded during the 2003-04 season after returning to the Sussex County League.',
        sourceRefs: CLUB_SOURCE_REFS.stLeonards,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'stourbridge',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.stourbridge,
  }),
  Object.freeze({
    clubKey: 'sudbury town',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Sudbury Wanderers in 1999 to form A.F.C. Sudbury.',
      sourceRefs: CLUB_SOURCE_REFS.sudburyTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1999,
        label: 'Merged with Sudbury Wanderers to form A.F.C. Sudbury.',
        sourceRefs: Object.freeze([
          ...CLUB_SOURCE_REFS.sudburyTown,
          ...CLUB_SOURCE_REFS.afcSudbury,
        ]),
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'sutton coldfield town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club below current tracked coverage after relegation from the Southern League Premier Division.',
    sourceRefs: CLUB_SOURCE_REFS.suttonColdfieldTown,
  }),
  statusOnlyRule({
    clubKey: 'tilbury',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club as active below current tracked coverage after its historical Southern League spell.',
    sourceRefs: CLUB_SOURCE_REFS.tilbury,
  }),
  statusOnlyRule({
    clubKey: 'tiverton town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.tivertonTown,
  }),
  statusOnlyRule({
    clubKey: 'tooting and mitcham united',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club as active below current tracked coverage after its Isthmian League history.',
    sourceRefs: CLUB_SOURCE_REFS.tootingAndMitchamUnited,
  }),
  statusOnlyRule({
    clubKey: 'tonbridge angels',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in National League South, a level 6 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.tonbridgeAngels,
  }),
  Object.freeze({
    clubKey: 'rugby town',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Formerly VS Rugby and Rugby United, the club is currently active below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.rugbyTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2000,
        label: 'VS Rugby changed name to Rugby United.',
        sourceRefs: CLUB_SOURCE_REFS.rugbyTown,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2005,
        label: 'Rugby United changed name to Rugby Town.',
        sourceRefs: CLUB_SOURCE_REFS.rugbyTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'walthamstow avenue',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel:
        'Merged into Leytonstone/Ilford in 1988; that club later became Redbridge Forest.',
      sourceRefs: CLUB_SOURCE_REFS.walthamstowAvenue,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1988,
        label: 'Merged with Leytonstone/Ilford, later renamed Redbridge Forest.',
        sourceRefs: CLUB_SOURCE_REFS.walthamstowAvenue,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'walton and hersham',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club as promoted from Southern League Premier Division South toward National League South status.',
    sourceRefs: CLUB_SOURCE_REFS.waltonAndHersham,
  }),
  Object.freeze({
    clubKey: 'waterlooville',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Havant Town in 1998 to form Havant & Waterlooville.',
      sourceRefs: CLUB_SOURCE_REFS.waterlooville,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1998,
        label: 'Merged with Havant Town to form Havant & Waterlooville.',
        sourceRefs: Object.freeze([
          ...CLUB_SOURCE_REFS.waterlooville,
          ...CLUB_SOURCE_REFS.havantAndWaterlooville,
        ]),
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'wellingborough town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'The earlier club folded after 2001-02; the current Wellingborough Town was re-founded in 2004 and plays below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.wellingboroughTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2002,
        label: 'The previous Wellingborough Town club folded after the 2001-02 season.',
        sourceRefs: CLUB_SOURCE_REFS.wellingboroughTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2004,
        label: 'Wellingborough Town was re-founded in 2004.',
        sourceRefs: CLUB_SOURCE_REFS.wellingboroughTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'whitby town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.whitbyTown,
  }),
  statusOnlyRule({
    clubKey: 'whitley bay',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in Northern League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.whitleyBay,
  }),
  statusOnlyRule({
    clubKey: 'willenhall town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club as last playing in the West Midlands (Regional) League, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.willenhallTown,
  }),
  Object.freeze({
    clubKey: 'windsor and eton',
    status: Object.freeze({
      current: 'defunct',
      reason: 'wound-up',
      reasonLabel:
        'The original Windsor & Eton club was wound up on 2 February 2011; later Windsor clubs are separate successor/same-name clubs.',
      sourceRefs: CLUB_SOURCE_REFS.windsorAndEton,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2010,
        date: '2011-02-02',
        label: 'Wound up due to large debts during the 2010-11 season.',
        sourceRefs: CLUB_SOURCE_REFS.windsorAndEton,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2011,
        label: 'Windsor F.C. was formed after the original Windsor & Eton folded.',
        sourceRefs: CLUB_SOURCE_REFS.windsorAndEton,
      }),
      lifecycleEvent({
        type: 'sameNameClubFormed',
        season: 2023,
        label: 'A new Windsor & Eton club was formed in 2023.',
        sourceRefs: CLUB_SOURCE_REFS.windsorAndEton,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'winsford united',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club as active below current tracked coverage after its historical Northern Premier League spell.',
    sourceRefs: CLUB_SOURCE_REFS.winsfordUnited,
  }),
  Object.freeze({
    clubKey: 'witney town',
    status: Object.freeze({
      current: 'active',
      reason: 'successor-active',
      reasonLabel:
        'The historical club folded in 2001, successor versions later folded, and Witney Town re-formed for 2024-25 below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.witneyTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2001,
        label: 'The historical Witney Town folded in the 2001 close season.',
        sourceRefs: CLUB_SOURCE_REFS.witneyTown,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2002,
        label: 'A phoenix club was formed as Witney United.',
        sourceRefs: CLUB_SOURCE_REFS.witneyTown,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2011,
        label: 'Witney United readopted the Witney Town name.',
        sourceRefs: CLUB_SOURCE_REFS.witneyTown,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2012,
        label: 'Witney Town dissolved during the 2012-13 season.',
        sourceRefs: CLUB_SOURCE_REFS.witneyTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2024,
        label: 'Witney Town re-formed for the 2024-25 season.',
        sourceRefs: CLUB_SOURCE_REFS.witneyTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'wivenhoe town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club as active below current tracked coverage after relegation from the Eastern Counties League Premier Division.',
    sourceRefs: CLUB_SOURCE_REFS.wivenhoeTown,
  }),
  Object.freeze({
    clubKey: 'wokingham town',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Merged with Emmbrook Sports in 2004 as Wokingham & Emmbrook, returned to the Wokingham Town name in 2024, and remains below tracked coverage.',
      sourceRefs: CLUB_SOURCE_REFS.wokinghamTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2004,
        label: 'Merged with Emmbrook Sports to form Wokingham & Emmbrook.',
        sourceRefs: CLUB_SOURCE_REFS.wokinghamTown,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2024,
        label: 'Wokingham & Emmbrook was renamed Wokingham Town.',
        sourceRefs: CLUB_SOURCE_REFS.wokinghamTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'nuneaton borough',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel:
        'The Nuneaton Borough identity resigned from the Southern League in January 2024 and entered liquidation before a new Nuneaton Town club formed.',
      sourceRefs: CLUB_SOURCE_REFS.nuneatonBorough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2018,
        label: 'Nuneaton Town reverted to the Nuneaton Borough name in 2018.',
        sourceRefs: CLUB_SOURCE_REFS.nuneatonBorough,
      }),
      lifecycleEvent({
        type: 'resigned',
        season: 2023,
        label: 'Resigned from the Southern League during the 2023-24 season.',
        sourceRefs: CLUB_SOURCE_REFS.nuneatonBorough,
      }),
      lifecycleEvent({
        type: 'liquidated',
        season: 2024,
        label: 'Entered liquidation as part of the 2024 reformation.',
        sourceRefs: CLUB_SOURCE_REFS.nuneatonBorough,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2024,
        label: 'A new Nuneaton Town club was formed for the 2024-25 season.',
        sourceRefs: CLUB_SOURCE_REFS.nuneatonTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'oswestry town',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel:
        'Mothballed in 1988, reactivated in 1993, and merged with Total Network Solutions in 2003.',
      sourceRefs: CLUB_SOURCE_REFS.oswestryTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'abeyance',
        season: 1988,
        label: 'The club was mothballed after the Victoria Road ground was sold.',
        sourceRefs: CLUB_SOURCE_REFS.oswestryTown,
      }),
      lifecycleEvent({
        type: 'reactivated',
        season: 1993,
        label: 'Oswestry Town started playing again in the Welsh National League.',
        sourceRefs: CLUB_SOURCE_REFS.oswestryTown,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 2003,
        label: 'Merged with Total Network Solutions, later renamed The New Saints.',
        sourceRefs: CLUB_SOURCE_REFS.oswestryTown,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'poole town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.pooleTown,
  }),
  Object.freeze({
    clubKey: 'redbridge',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Wikipedia lists the club below current tracked coverage after the Ford United name change to Redbridge in 2004.',
      sourceRefs: CLUB_SOURCE_REFS.redbridge,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2004,
        label: 'Ford United changed name to Redbridge in July 2004.',
        sourceRefs: CLUB_SOURCE_REFS.redbridge,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'redditch united',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.redditchUnited,
  }),
  Object.freeze({
    clubKey: 'radcliffe',
    status: Object.freeze({
      current: 'active',
      reason: 'possibly-missing-from-current-data',
      reasonLabel:
        'Wikipedia lists the club in National League North, a level 6 league inside tracked but sparse coverage.',
      sourceRefs: CLUB_SOURCE_REFS.radcliffe,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2018,
        label: 'Radcliffe Borough officially dropped Borough from the club name.',
        sourceRefs: CLUB_SOURCE_REFS.radcliffe,
      }),
      lifecycleEvent({
        type: 'promoted',
        season: 2024,
        label:
          'Won the Northern Premier League Premier Division and earned promotion to National League North.',
        sourceRefs: CLUB_SOURCE_REFS.radcliffe,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'runcorn fc halton',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Runcorn FC Halton resigned from the Northern Premier League and ceased activity in 2006; supporters formed Runcorn Linnets.',
      sourceRefs: CLUB_SOURCE_REFS.runcornFcHalton,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2000,
        label: 'Runcorn F.C. changed name to Runcorn FC Halton after moving to Halton Stadium.',
        sourceRefs: CLUB_SOURCE_REFS.runcornFcHalton,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2006,
        label: 'Resigned from the Northern Premier League and ceased activity.',
        sourceRefs: CLUB_SOURCE_REFS.runcornFcHalton,
      }),
      lifecycleEvent({
        type: 'supporterPhoenixFormed',
        season: 2006,
        label: 'Supporters formed Runcorn Linnets as a replacement club.',
        sourceRefs: CLUB_SOURCE_REFS.runcornLinnets,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'stafford rangers',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One West, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.staffordRangers,
  }),
  Object.freeze({
    clubKey: 'staines town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Suspended operations in March 2022 and its league place was taken by another club in July 2022.',
      sourceRefs: CLUB_SOURCE_REFS.stainesTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'suspended-operations',
        season: 2021,
        date: '2022-03-29',
        label: 'Suspended operations during a dispute with its landlord.',
        sourceRefs: CLUB_SOURCE_REFS.stainesTown,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2022,
        label:
          'Its Combined Counties League place was taken by Hilltop, effectively ending the club.',
        sourceRefs: CLUB_SOURCE_REFS.stainesTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'thurrock',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Resigned from the Isthmian League in March 2018 and played its final fixture in April 2018.',
      sourceRefs: CLUB_SOURCE_REFS.thurrock,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 1985,
        label: 'Essex Sports was renamed Purfleet before entering senior football.',
        sourceRefs: CLUB_SOURCE_REFS.thurrock,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2003,
        label: 'Purfleet adopted the Thurrock name.',
        sourceRefs: CLUB_SOURCE_REFS.thurrock,
      }),
      lifecycleEvent({
        type: 'resigned',
        season: 2017,
        date: '2018-03-31',
        label: 'Formally resigned from the Isthmian League.',
        sourceRefs: CLUB_SOURCE_REFS.thurrock,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2018,
        date: '2018-04-28',
        label: 'Played its final competitive fixture.',
        sourceRefs: CLUB_SOURCE_REFS.thurrock,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'trowbridge town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the reformed club at Step 7 of the National League System, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.trowbridgeTown,
  }),
  statusOnlyRule({
    clubKey: 'whitehawk',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.whitehawk,
  }),
  statusOnlyRule({
    clubKey: 'witton albion',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One West, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.wittonAlbion,
  }),
  statusOnlyRule({
    clubKey: 'gainsborough trinity',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.gainsboroughTrinity,
  }),
  statusOnlyRule({
    clubKey: 'durham city',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Wearside League Division One, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.durhamCity,
  }),
  statusOnlyRule({
    clubKey: 'ashington',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One East, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.ashington,
  }),
  statusOnlyRule({
    clubKey: 'nelson',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the North West Counties League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.nelson,
  }),
  Object.freeze({
    clubKey: 'new brighton',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'The original Football League club disbanded in 1983; a later same-name club formed in 1993 and folded in 2012.',
      sourceRefs: CLUB_SOURCE_REFS.newBrighton,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 1983,
        label: 'The original club disbanded in 1983.',
        sourceRefs: CLUB_SOURCE_REFS.newBrighton,
      }),
      lifecycleEvent({
        type: 'phoenix',
        season: 1993,
        label: 'A later club with the same name was formed in 1993.',
        sourceRefs: CLUB_SOURCE_REFS.newBrighton,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2012,
        label: 'The later same-name club folded in 2012.',
        sourceRefs: CLUB_SOURCE_REFS.newBrighton,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'gateshead 1899',
    current: 'historical',
    reason: 'successor-active',
    reasonLabel:
      'The older Gateshead identity is historical; modern Gateshead is tracked separately as an active successor identity.',
    sourceRefs: CLUB_SOURCE_REFS.gateshead,
  }),
  statusOnlyRule({
    clubKey: 'workington',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.workington,
  }),
  statusOnlyRule({
    clubKey: 'halifax town',
    current: 'historical',
    reason: 'phoenix-club-active',
    reasonLabel:
      'Halifax Town is historical; FC Halifax Town is tracked separately as an active phoenix identity.',
    sourceRefs: CLUB_SOURCE_REFS.halifaxTown,
  }),
  statusOnlyRule({
    clubKey: 'hyde',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hyde,
  }),
  statusOnlyRule({
    clubKey: 'nuneaton town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One Midlands, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.nuneatonTown,
  }),
  statusOnlyRule({
    clubKey: 'billericay town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in National League South, a level 6 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.billericayTown,
  }),
  statusOnlyRule({
    clubKey: 'guiseley',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.guiseley,
  }),
  statusOnlyRule({
    clubKey: 'concord rangers',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League North Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.concordRangers,
  }),
  statusOnlyRule({
    clubKey: 'dulwich hamlet',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.dulwichHamlet,
  }),
  statusOnlyRule({
    clubKey: 'hungerford town',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Division One South, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.hungerfordTown,
  }),
  statusOnlyRule({
    clubKey: 'kettering town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.ketteringTown,
  }),
  statusOnlyRule({
    clubKey: 'banbury united',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.banburyUnited,
  }),
  statusOnlyRule({
    clubKey: 'bishops stortford',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bishopsStortford,
  }),
  statusOnlyRule({
    clubKey: 'blyth spartans',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One East, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.blythSpartans,
  }),
  statusOnlyRule({
    clubKey: 'dartford',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.dartford,
  }),
  statusOnlyRule({
    clubKey: 'gloucester city',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.gloucesterCity,
  }),
  statusOnlyRule({
    clubKey: 'havant and waterlooville',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.havantAndWaterlooville,
  }),
  statusOnlyRule({
    clubKey: 'taunton town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division South, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.tauntonTown,
  }),
  statusOnlyRule({
    clubKey: 'aveley',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.aveley,
  }),
  statusOnlyRule({
    clubKey: 'needham market',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.needhamMarket,
  }),
  statusOnlyRule({
    clubKey: 'st albans city',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.stAlbansCity,
  }),
  statusOnlyRule({
    clubKey: 'warrington town',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.warringtonTown,
  }),
  statusOnlyRule({
    clubKey: 'welling united',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.wellingUnited,
  }),
  statusOnlyRule({
    clubKey: 'glossop',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists Glossop North End in the North West Counties League Premier Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.glossop,
  }),
  statusOnlyRule({
    clubKey: 'stalybridge celtic',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One West, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.stalybridgeCeltic,
  }),
  statusOnlyRule({
    clubKey: 'darlington 1883',
    current: 'historical',
    reason: 'successor-active',
    reasonLabel:
      'The older Darlington Football League identity is historical; modern Darlington is tracked separately as an active successor identity.',
    sourceRefs: CLUB_SOURCE_REFS.darlington,
  }),
  statusOnlyRule({
    clubKey: 'cheshunt',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League Premier Division, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.cheshunt,
  }),
  statusOnlyRule({
    clubKey: 'rushall olympic',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.rushallOlympic,
  }),
  statusOnlyRule({
    clubKey: 'weymouth',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Division One South, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.weymouth,
  }),
  Object.freeze({
    clubKey: 'northwich victoria',
    status: Object.freeze({
      current: 'active',
      reason: 'not-in-tracked-leagues',
      reasonLabel:
        'Active below current tracked league coverage after leaving the Football League.',
      sourceRefs: CLUB_SOURCE_REFS.northwichVictoria,
    }),
  }),
  Object.freeze({
    clubKey: 'hereford united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Wound up in the High Court in December 2014.',
      sourceRefs: CLUB_SOURCE_REFS.herefordUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2014,
        date: '2014-12-19',
        label: 'Wound up in the High Court with substantial debts.',
        sourceRefs: CLUB_SOURCE_REFS.herefordUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hereford',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2014,
        date: '2014-12-22',
        label: 'Founded as a phoenix club for Hereford United.',
        sourceRefs: CLUB_SOURCE_REFS.hereford,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'rushden and diamonds',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel: 'Expelled from the Conference in 2011 and subsequently dissolved.',
      sourceRefs: CLUB_SOURCE_REFS.rushdenAndDiamonds,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'expelled',
        season: 2011,
        date: '2011-06-11',
        label:
          'Expelled from the Conference because the club could not guarantee completing fixtures.',
        sourceRefs: CLUB_SOURCE_REFS.rushdenAndDiamonds,
      }),
      lifecycleEvent({
        type: 'dissolved',
        season: 2011,
        label: 'The club dissolved after its financial collapse.',
        sourceRefs: CLUB_SOURCE_REFS.rushdenAndDiamonds,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'scarborough',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Wound up in 2007; Scarborough Athletic was formed as a phoenix club.',
      sourceRefs: CLUB_SOURCE_REFS.scarborough,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2006,
        date: '2007-06-20',
        label: 'Wound up in the High Court after 128 years.',
        sourceRefs: CLUB_SOURCE_REFS.scarborough,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2007,
        date: '2007-06-25',
        label: 'Scarborough Athletic was formed as a phoenix club.',
        sourceRefs: CLUB_SOURCE_REFS.scarboroughAthletic,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'scarborough athletic',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2007,
        date: '2007-06-25',
        label: 'Formed as a phoenix club after Scarborough F.C. was wound up.',
        sourceRefs: CLUB_SOURCE_REFS.scarboroughAthletic,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'canvey island',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Isthmian League North Division, below current tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.canveyIsland,
  }),
  Object.freeze({
    clubKey: 'farnborough town',
    status: Object.freeze({
      current: 'historical',
      reason: 'successor-active',
      reasonLabel:
        'Farnborough Town entered administration, was expelled from the Football Conference, and reformed as Farnborough Football Club.',
      sourceRefs: CLUB_SOURCE_REFS.farnboroughTown,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'administration',
        season: 2006,
        label: 'Went into administration during the 2006-07 season.',
        sourceRefs: CLUB_SOURCE_REFS.farnboroughTown,
      }),
      lifecycleEvent({
        type: 'expelled',
        season: 2006,
        label: 'Expelled from the Football Conference in May 2007.',
        sourceRefs: CLUB_SOURCE_REFS.farnboroughTown,
      }),
      lifecycleEvent({
        type: 'reformed',
        season: 2007,
        label: 'Reformed as Farnborough Football Club.',
        sourceRefs: CLUB_SOURCE_REFS.farnboroughTown,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'fisher athletic',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Wound up by the High Court in May 2009; Fisher F.C. was formed soon after.',
      sourceRefs: CLUB_SOURCE_REFS.fisherAthletic,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2008,
        date: '2009-05-13',
        label: 'Wound up by the High Court after failing to repay debts.',
        sourceRefs: CLUB_SOURCE_REFS.fisherAthletic,
      }),
      lifecycleEvent({
        type: 'phoenixFormed',
        season: 2009,
        date: '2009-05-29',
        label: 'Fisher F.C. was formed after Fisher Athletic folded.',
        sourceRefs: CLUB_SOURCE_REFS.fisher,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ebbsfleet united',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2007,
        label: 'Gravesend & Northfleet changed name to Ebbsfleet United in 2007.',
        sourceRefs: CLUB_SOURCE_REFS.ebbsfleetUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hayes',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Yeading in 2007 to form Hayes & Yeading United.',
      sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2007,
        date: '2007-05-18',
        label: 'Merged with Yeading to form Hayes & Yeading United.',
        sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'yeading',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Hayes in 2007 to form Hayes & Yeading United.',
      sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2007,
        date: '2007-05-18',
        label: 'Merged with Hayes to form Hayes & Yeading United.',
        sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'hyde united',
    status: Object.freeze({
      current: 'active',
      reason: 'possibly-missing-from-current-data',
      reasonLabel:
        'Wikipedia lists the club in the Northern Premier League Premier Division, a level 7 league inside tracked but sparse coverage.',
      sourceRefs: CLUB_SOURCE_REFS.hyde,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2010,
        label: 'Changed name to Hyde F.C. before the 2010-11 season.',
        sourceRefs: CLUB_SOURCE_REFS.hyde,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 2015,
        label: 'Changed name back to Hyde United in 2015.',
        sourceRefs: CLUB_SOURCE_REFS.hyde,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ilkeston town',
    status: Object.freeze({
      current: 'defunct',
      reason: 'liquidated',
      reasonLabel:
        'The 1945 Ilkeston Town club was liquidated in 2010; Ilkeston F.C. and the current Ilkeston Town are successor clubs.',
      sourceRefs: CLUB_SOURCE_REFS.ilkestonTown1945,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'liquidated',
        season: 2010,
        date: '2010-09-08',
        label: 'Liquidated after a winding-up order over unpaid tax.',
        sourceRefs: CLUB_SOURCE_REFS.ilkestonTown1945,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2010,
        label: 'Ilkeston F.C. was formed as successor club to Ilkeston Town.',
        sourceRefs: CLUB_SOURCE_REFS.ilkestonFc,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2017,
        label: 'The current Ilkeston Town was formed after Ilkeston F.C. folded.',
        sourceRefs: CLUB_SOURCE_REFS.ilkestonTown2017,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'ilkeston town 2017',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'successorFormed',
        season: 2017,
        label: 'Formed after Ilkeston F.C. folded, taking the name of earlier Ilkeston clubs.',
        sourceRefs: CLUB_SOURCE_REFS.ilkestonTown2017,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'moor green',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Solihull Borough in 2007 to form Solihull Moors.',
      sourceRefs: CLUB_SOURCE_REFS.moorGreen,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 2007,
        date: '2007-06-01',
        label: 'Merged with Solihull Borough to form Solihull Moors.',
        sourceRefs: CLUB_SOURCE_REFS.moorGreen,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'redbridge forest',
    status: Object.freeze({
      current: 'merged',
      reason: 'merged',
      reasonLabel: 'Merged with Dagenham in 1992 to form Dagenham & Redbridge.',
      sourceRefs: CLUB_SOURCE_REFS.redbridgeForest,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'merged',
        season: 1979,
        label: 'Leytonstone and Ilford merged to form Leytonstone & Ilford.',
        sourceRefs: CLUB_SOURCE_REFS.redbridgeForest,
      }),
      lifecycleEvent({
        type: 'renamed',
        season: 1989,
        label:
          'Leytonstone & Ilford adopted the Redbridge Forest name after incorporating Walthamstow Avenue.',
        sourceRefs: CLUB_SOURCE_REFS.redbridgeForest,
      }),
      lifecycleEvent({
        type: 'merged',
        season: 1992,
        label: 'Merged with Dagenham to form Dagenham & Redbridge.',
        sourceRefs: CLUB_SOURCE_REFS.redbridgeForest,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'stevenage',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'renamed',
        season: 2010,
        label: 'Dropped Borough from the club name after promotion to the Football League.',
        sourceRefs: CLUB_SOURCE_REFS.stevenage,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'team bath',
    status: Object.freeze({
      current: 'defunct',
      reason: 'dissolved',
      reasonLabel:
        'Disbanded at the end of the 2008-09 season after being disqualified from further promotion.',
      sourceRefs: CLUB_SOURCE_REFS.teamBath,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'dissolved',
        season: 2008,
        label: 'Disbanded at the end of the 2008-09 season.',
        sourceRefs: CLUB_SOURCE_REFS.teamBath,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'telford united',
    status: Object.freeze({
      current: 'defunct',
      reason: 'folded',
      reasonLabel: 'Wound up in 2004; AFC Telford United was formed as a successor club.',
      sourceRefs: CLUB_SOURCE_REFS.telfordUnited,
    }),
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'folded',
        season: 2003,
        date: '2004-05-27',
        label: 'Liquidated after severe financial problems.',
        sourceRefs: CLUB_SOURCE_REFS.telfordUnited,
      }),
      lifecycleEvent({
        type: 'successorFormed',
        season: 2004,
        date: '2004-05-27',
        label: 'AFC Telford United was formed after Telford United folded.',
        sourceRefs: CLUB_SOURCE_REFS.afcTelfordUnited,
      }),
    ]),
  }),
  Object.freeze({
    clubKey: 'afc telford united',
    lifecycleEvents: Object.freeze([
      lifecycleEvent({
        type: 'successorFormed',
        season: 2004,
        date: '2004-05-27',
        label: 'Formed after the original Telford United folded.',
        sourceRefs: CLUB_SOURCE_REFS.afcTelfordUnited,
      }),
    ]),
  }),
  statusOnlyRule({
    clubKey: 'vauxhall motors',
    current: 'active',
    reason: 'not-in-tracked-leagues',
    reasonLabel:
      'Wikipedia lists the club in the Northern Premier League Division One West after resigning from the Football Conference.',
    sourceRefs: CLUB_SOURCE_REFS.vauxhallMotors,
  }),
  statusOnlyRule({
    clubKey: 'worcester city',
    current: 'active',
    reason: 'possibly-missing-from-current-data',
    reasonLabel:
      'Wikipedia lists the club in the Southern League Premier Division Central, a level 7 league inside tracked but sparse coverage.',
    sourceRefs: CLUB_SOURCE_REFS.worcesterCity,
  }),
]);

export const CLUB_RELATIONSHIP_RULES = Object.freeze([
  Object.freeze({
    fromClubKey: 'accrington stanley 1891',
    toClubKey: 'accrington stanley',
    relationship: 'phoenix',
    season: 1968,
    label: 'The modern Accrington Stanley was formed after the 1891 club folded.',
    sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
  }),
  Object.freeze({
    fromClubKey: 'aldershot',
    toClubKey: 'aldershot town',
    relationship: 'phoenix',
    season: 1992,
    label: 'Aldershot Town was founded after Aldershot F.C. was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.aldershotTown,
  }),
  Object.freeze({
    fromClubKey: 'bangor city',
    toClubKey: 'bangor city 1876',
    relationship: 'supporterPhoenix',
    season: 2019,
    label:
      'Bangor City 1876 was formed by Bangor City supporters before the original club withdrew and was dissolved.',
    sourceRefs: CLUB_SOURCE_REFS.bangorCity1876,
  }),
  Object.freeze({
    fromClubKey: 'bromsgrove rovers',
    toClubKey: 'bromsgrove sporting',
    relationship: 'phoenix',
    season: 2009,
    label:
      'Bromsgrove Sporting was formed by a supporters consortium after Bromsgrove Rovers went into administration.',
    sourceRefs: CLUB_SOURCE_REFS.bromsgroveSporting,
  }),
  Object.freeze({
    fromClubKey: 'dagenham',
    toClubKey: 'dagenham and redbridge',
    relationship: 'merger',
    season: 1992,
    label: 'Dagenham merged with Redbridge Forest to form Dagenham & Redbridge.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.dagenham,
      ...CLUB_SOURCE_REFS.dagenhamAndRedbridge,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'east thurrock united',
    toClubKey: 'east thurrock community',
    relationship: 'phoenix',
    season: 2023,
    label:
      'East Thurrock Community was formed as a phoenix club after East Thurrock United was liquidated.',
    sourceRefs: CLUB_SOURCE_REFS.eastThurrockCommunity,
  }),
  Object.freeze({
    fromClubKey: 'eastwood town',
    toClubKey: 'eastwood cfc',
    relationship: 'successor',
    season: 2014,
    label: 'Eastwood C.F.C. was formed following the demise of Eastwood Town.',
    sourceRefs: CLUB_SOURCE_REFS.eastwoodCfc,
  }),
  Object.freeze({
    fromClubKey: 'enfield',
    toClubKey: 'enfield town',
    relationship: 'supporterPhoenix',
    season: 2001,
    label: 'Enfield Town was founded by supporters as a fan-led breakaway from Enfield.',
    sourceRefs: CLUB_SOURCE_REFS.enfieldTown,
  }),
  Object.freeze({
    fromClubKey: 'burton swifts',
    toClubKey: 'burton united',
    relationship: 'merger',
    season: 1901,
    label: 'Burton United was formed by a merger of Burton Swifts and Burton Wanderers.',
    sourceRefs: CLUB_SOURCE_REFS.burtonSwifts,
  }),
  Object.freeze({
    fromClubKey: 'burton wanderers',
    toClubKey: 'burton united',
    relationship: 'merger',
    season: 1901,
    label: 'Burton United was formed by a merger of Burton Swifts and Burton Wanderers.',
    sourceRefs: CLUB_SOURCE_REFS.burtonWanderers,
  }),
  Object.freeze({
    fromClubKey: 'burton united',
    toClubKey: 'burton albion',
    relationship: 'successor',
    season: 1950,
    label:
      'The Burton football lineage continued through Burton All Saints/Burton Town and later Burton Albion.',
    sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
  }),
  Object.freeze({
    fromClubKey: 'chester city',
    toClubKey: 'chester',
    relationship: 'phoenix',
    season: 2010,
    label: 'Chester was formed after Chester City was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.chester,
  }),
  Object.freeze({
    fromClubKey: 'farnborough town',
    toClubKey: 'farnborough',
    relationship: 'successor',
    season: 2007,
    label:
      'Farnborough Football Club continued after Farnborough Town entered administration and was expelled from the Football Conference.',
    sourceRefs: CLUB_SOURCE_REFS.farnborough,
  }),
  Object.freeze({
    fromClubKey: 'fisher athletic',
    toClubKey: 'fisher',
    relationship: 'phoenix',
    season: 2009,
    label: 'Fisher F.C. was formed after Fisher Athletic was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.fisher,
  }),
  Object.freeze({
    fromClubKey: 'darlington 1883',
    toClubKey: 'darlington',
    relationship: 'phoenix',
    label:
      'Modern Darlington is tracked separately after the Football League-era club was revived outside the EFL.',
    sourceRefs: CLUB_SOURCE_REFS.darlington,
  }),
  Object.freeze({
    fromClubKey: 'gateshead 1899',
    toClubKey: 'gateshead',
    relationship: 'successor',
    label: 'Modern Gateshead is tracked separately from the older Gateshead identity.',
    sourceRefs: CLUB_SOURCE_REFS.gateshead,
  }),
  Object.freeze({
    fromClubKey: 'hayes',
    toClubKey: 'hayes and yeading united',
    relationship: 'merger',
    season: 2007,
    label: 'Hayes merged with Yeading to form Hayes & Yeading United.',
    sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
  }),
  Object.freeze({
    fromClubKey: 'hinckley united',
    toClubKey: 'hinckley afc',
    relationship: 'supporterPhoenix',
    season: 2014,
    label: 'Hinckley AFC was formed by supporters after Hinckley United was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.hinckleyAfc,
  }),
  Object.freeze({
    fromClubKey: 'halifax town',
    toClubKey: 'fc halifax town',
    relationship: 'phoenix',
    label: 'FC Halifax Town is tracked separately as a phoenix identity after Halifax Town.',
    sourceRefs: CLUB_SOURCE_REFS.halifaxTown,
  }),
  Object.freeze({
    fromClubKey: 'hereford united',
    toClubKey: 'hereford',
    relationship: 'phoenix',
    season: 2014,
    label: 'Hereford was founded as a phoenix club after Hereford United was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.hereford,
  }),
  Object.freeze({
    fromClubKey: 'ilkeston town',
    toClubKey: 'ilkeston fc',
    relationship: 'successor',
    season: 2010,
    label: 'Ilkeston F.C. was formed as successor club to the liquidated 1945 Ilkeston Town.',
    sourceRefs: CLUB_SOURCE_REFS.ilkestonFc,
  }),
  Object.freeze({
    fromClubKey: 'ilkeston town',
    toClubKey: 'ilkeston town 2017',
    relationship: 'successor',
    season: 2017,
    label:
      'The current Ilkeston Town was formed after Ilkeston F.C. folded, continuing the town lineage after the 1945 club.',
    sourceRefs: CLUB_SOURCE_REFS.ilkestonTown2017,
  }),
  Object.freeze({
    fromClubKey: 'ilkeston fc',
    toClubKey: 'ilkeston town 2017',
    relationship: 'successor',
    season: 2017,
    label: 'The current Ilkeston Town was formed after Ilkeston F.C. folded.',
    sourceRefs: CLUB_SOURCE_REFS.ilkestonTown2017,
  }),
  Object.freeze({
    fromClubKey: 'kings lynn',
    toClubKey: 'kings lynn town',
    relationship: 'phoenix',
    season: 2010,
    label: "King's Lynn Town was founded as a phoenix club after King's Lynn F.C. was wound up.",
    sourceRefs: CLUB_SOURCE_REFS.kingsLynnTown,
  }),
  Object.freeze({
    fromClubKey: 'leeds city',
    toClubKey: 'leeds united',
    relationship: 'successor',
    season: 1919,
    label: 'Leeds United was founded after Leeds City was expelled and dissolved.',
    sourceRefs: CLUB_SOURCE_REFS.leedsCity,
  }),
  Object.freeze({
    fromClubKey: 'maidstone united 1897',
    toClubKey: 'maidstone united',
    relationship: 'phoenix',
    season: 1992,
    label: 'The modern Maidstone United traces to the revived club after the 1897 club folded.',
    sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
  }),
  Object.freeze({
    fromClubKey: 'merthyr tydfil',
    toClubKey: 'merthyr town',
    relationship: 'successor',
    season: 2010,
    label: 'Merthyr Tydfil liquidated and reformed under the Merthyr Town name in 2010.',
    sourceRefs: Object.freeze([...CLUB_SOURCE_REFS.merthyrTydfil, ...CLUB_SOURCE_REFS.merthyrTown]),
  }),
  Object.freeze({
    fromClubKey: 'moor green',
    toClubKey: 'solihull moors',
    relationship: 'merger',
    season: 2007,
    label: 'Moor Green merged with Solihull Borough to form Solihull Moors.',
    sourceRefs: Object.freeze([...CLUB_SOURCE_REFS.moorGreen, ...CLUB_SOURCE_REFS.solihullMoors]),
  }),
  Object.freeze({
    fromClubKey: 'newport county 1912',
    toClubKey: 'newport county',
    relationship: 'phoenix',
    season: 1989,
    label: 'Newport County was reformed by supporters after the original club folded.',
    sourceRefs: CLUB_SOURCE_REFS.newportCounty,
  }),
  Object.freeze({
    fromClubKey: 'nuneaton borough',
    toClubKey: 'nuneaton town',
    relationship: 'phoenix',
    season: 2024,
    label:
      'A new Nuneaton Town club was formed after Nuneaton Borough resigned and entered liquidation.',
    sourceRefs: CLUB_SOURCE_REFS.nuneatonBorough,
  }),
  Object.freeze({
    fromClubKey: 'rotherham county',
    toClubKey: 'rotherham united',
    relationship: 'merger',
    season: 1925,
    label:
      'Rotherham County merged with the later Rotherham Town (1899), not the earlier Football League Rotherham Town, to form Rotherham United.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.rotherhamCounty,
      ...CLUB_SOURCE_REFS.rotherhamTown1899,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'runcorn fc halton',
    toClubKey: 'runcorn linnets',
    relationship: 'supporterPhoenix',
    season: 2006,
    label:
      'Runcorn Linnets was formed by supporters after Runcorn FC Halton resigned and ceased activity.',
    sourceRefs: CLUB_SOURCE_REFS.runcornLinnets,
  }),
  Object.freeze({
    fromClubKey: 'rushden town',
    toClubKey: 'rushden and diamonds',
    relationship: 'merger',
    season: 1992,
    label: 'Rushden Town merged with Irthlingborough Diamonds to form Rushden & Diamonds.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.rushdenTown,
      ...CLUB_SOURCE_REFS.rushdenAndDiamonds,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'walthamstow avenue',
    toClubKey: 'redbridge forest',
    relationship: 'merger',
    season: 1988,
    label: 'Walthamstow Avenue merged into Leytonstone/Ilford, later renamed Redbridge Forest.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.walthamstowAvenue,
      ...CLUB_SOURCE_REFS.redbridgeForest,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'waterlooville',
    toClubKey: 'havant and waterlooville',
    relationship: 'merger',
    season: 1998,
    label: 'Waterlooville merged with Havant Town to form Havant & Waterlooville.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.waterlooville,
      ...CLUB_SOURCE_REFS.havantAndWaterlooville,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'redbridge forest',
    toClubKey: 'dagenham and redbridge',
    relationship: 'merger',
    season: 1992,
    label: 'Redbridge Forest merged with Dagenham to form Dagenham & Redbridge.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.redbridgeForest,
      ...CLUB_SOURCE_REFS.dagenhamAndRedbridge,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'solihull borough',
    toClubKey: 'solihull moors',
    relationship: 'merger',
    season: 2007,
    label: 'Solihull Borough merged with Moor Green to form Solihull Moors.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.solihullBorough,
      ...CLUB_SOURCE_REFS.solihullMoors,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'spennymoor united',
    toClubKey: 'spennymoor town',
    relationship: 'merger',
    season: 2005,
    label: 'Spennymoor United and Evenwood Town formed the basis of Spennymoor Town.',
    sourceRefs: Object.freeze([
      ...CLUB_SOURCE_REFS.spennymoorUnited,
      ...CLUB_SOURCE_REFS.spennymoorTown,
    ]),
  }),
  Object.freeze({
    fromClubKey: 'scarborough',
    toClubKey: 'scarborough athletic',
    relationship: 'phoenix',
    season: 2007,
    label: 'Scarborough Athletic was formed as a phoenix club after Scarborough F.C. was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.scarboroughAthletic,
  }),
  Object.freeze({
    fromClubKey: 'rushden and diamonds',
    toClubKey: 'afc rushden and diamonds',
    relationship: 'supporterPhoenix',
    season: 2011,
    label:
      'AFC Rushden & Diamonds was formed by supporters after Rushden & Diamonds was expelled and dissolved.',
    sourceRefs: CLUB_SOURCE_REFS.afcRushdenAndDiamonds,
  }),
  Object.freeze({
    fromClubKey: 'telford united',
    toClubKey: 'afc telford united',
    relationship: 'phoenix',
    season: 2004,
    label: 'AFC Telford United was formed after Telford United was wound up.',
    sourceRefs: CLUB_SOURCE_REFS.afcTelfordUnited,
  }),
  Object.freeze({
    fromClubKey: 'wigan borough',
    toClubKey: 'wigan athletic',
    relationship: 'successor',
    sourceRefs: FORMER_EFL_CLUBS_SOURCE,
  }),
  Object.freeze({
    fromClubKey: 'wimbledon',
    toClubKey: 'milton keynes dons',
    relationship: 'relocation',
    season: 2004,
    label: 'Wimbledon F.C. relocated to Milton Keynes and became Milton Keynes Dons.',
    sourceRefs: CLUB_SOURCE_REFS.miltonKeynesDons,
  }),
  Object.freeze({
    fromClubKey: 'wimbledon',
    toClubKey: 'afc wimbledon',
    relationship: 'supporterPhoenix',
    season: 2002,
    label: 'AFC Wimbledon was founded by supporters after Wimbledon F.C. was allowed to relocate.',
    sourceRefs: CLUB_SOURCE_REFS.afcWimbledon,
  }),
  Object.freeze({
    fromClubKey: 'yeading',
    toClubKey: 'hayes and yeading united',
    relationship: 'merger',
    season: 2007,
    label: 'Yeading merged with Hayes to form Hayes & Yeading United.',
    sourceRefs: CLUB_SOURCE_REFS.hayesAndYeadingUnited,
  }),
]);

const CLUB_IDENTITY_RULES_BY_KEY = new Map<string, (typeof CLUB_IDENTITY_RULES)[number]>(
  CLUB_IDENTITY_RULES.map((rule) => [rule.clubKey, rule])
);
const CLUB_LIFECYCLE_RULES_BY_KEY = new Map<string, (typeof CLUB_LIFECYCLE_RULES)[number]>(
  CLUB_LIFECYCLE_RULES.map((rule) => [rule.clubKey, rule])
);

function lineageAuditRule({
  clubKey,
  observedNames,
  allowedSeasonRanges,
  expectedStatus,
  note,
  sourceRefs,
}: {
  clubKey: string;
  observedNames: string[];
  allowedSeasonRanges: { fromSeason: number; toSeason?: number | null; label?: string }[];
  expectedStatus?: { current: string; reason?: string };
  note: string;
  sourceRefs: readonly ClubSourceRef[];
}) {
  return Object.freeze({
    clubKey,
    observedNames: Object.freeze(observedNames),
    allowedSeasonRanges: Object.freeze(
      allowedSeasonRanges.map((range) =>
        Object.freeze({
          fromSeason: range.fromSeason,
          toSeason: range.toSeason ?? null,
          label: range.label ?? null,
        })
      )
    ),
    expectedStatus: expectedStatus ? Object.freeze({ ...expectedStatus }) : null,
    note,
    sourceRefs,
  });
}

export const CLUB_LINEAGE_AUDIT_RULES = Object.freeze([
  lineageAuditRule({
    clubKey: 'accrington',
    observedNames: ['Accrington'],
    allowedSeasonRanges: [{ fromSeason: 1888, toSeason: 1892 }],
    expectedStatus: { current: 'defunct', reason: 'folded' },
    note: 'Original Accrington identity folded after leaving the Football League.',
    sourceRefs: CLUB_SOURCE_REFS.accrington,
  }),
  lineageAuditRule({
    clubKey: 'accrington stanley 1891',
    observedNames: ['Accrington Stanley'],
    allowedSeasonRanges: [
      { fromSeason: 1921, toSeason: 1961, label: 'original Accrington Stanley' },
      { fromSeason: 1991, toSeason: null, label: 'modern Accrington Stanley' },
    ],
    expectedStatus: { current: 'defunct', reason: 'liquidated' },
    note: 'The 1891 Accrington Stanley identity is distinct from the modern club formed in 1968.',
    sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
  }),
  lineageAuditRule({
    clubKey: 'accrington stanley',
    observedNames: [],
    allowedSeasonRanges: [],
    expectedStatus: { current: 'active' },
    note: 'The modern Accrington Stanley identity should remain separate from the 1891 club.',
    sourceRefs: CLUB_SOURCE_REFS.accringtonStanley1891,
  }),
  lineageAuditRule({
    clubKey: 'bootle',
    observedNames: ['Bootle'],
    allowedSeasonRanges: [{ fromSeason: 1890, toSeason: 1892 }],
    expectedStatus: { current: 'defunct', reason: 'liquidated' },
    note: 'Original Bootle resigned from the Football League and went into liquidation in 1893.',
    sourceRefs: CLUB_SOURCE_REFS.bootle1879,
  }),
  lineageAuditRule({
    clubKey: 'new brighton',
    observedNames: ['New Brighton'],
    allowedSeasonRanges: [{ fromSeason: 1923, toSeason: 1950 }],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'Original New Brighton left the Football League after 1950-51 and later disbanded.',
    sourceRefs: CLUB_SOURCE_REFS.newBrighton,
  }),
  lineageAuditRule({
    clubKey: 'aberdare athletic',
    observedNames: ['Aberdare Athletic'],
    allowedSeasonRanges: [{ fromSeason: 1921, toSeason: 1926 }],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'Aberdare Athletic lost its Football League place and dissolved in 1928.',
    sourceRefs: CLUB_SOURCE_REFS.aberdareAthletic,
  }),
  lineageAuditRule({
    clubKey: 'middlesbrough ironopolis',
    observedNames: ['Middlesbrough Ironopolis'],
    allowedSeasonRanges: [{ fromSeason: 1893, toSeason: 1893 }],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'Middlesbrough Ironopolis dissolved after its single Football League season.',
    sourceRefs: CLUB_SOURCE_REFS.middlesbroughIronopolis,
  }),
  lineageAuditRule({
    clubKey: 'leeds city',
    observedNames: ['Leeds City'],
    allowedSeasonRanges: [{ fromSeason: 1905, toSeason: 1919 }],
    expectedStatus: { current: 'defunct', reason: 'expelled' },
    note: 'Leeds City was expelled and dissolved in 1919.',
    sourceRefs: CLUB_SOURCE_REFS.leedsCity,
  }),
  lineageAuditRule({
    clubKey: 'chester city',
    observedNames: ['Chester City'],
    allowedSeasonRanges: [{ fromSeason: 1982, toSeason: 2009 }],
    expectedStatus: { current: 'defunct', reason: 'folded' },
    note: 'Chester City was expelled and wound up in 2010; modern Chester is separate.',
    sourceRefs: CLUB_SOURCE_REFS.chesterCity,
  }),
  lineageAuditRule({
    clubKey: 'hereford united',
    observedNames: ['Hereford United'],
    allowedSeasonRanges: [{ fromSeason: 1972, toSeason: 2013 }],
    expectedStatus: { current: 'defunct', reason: 'folded' },
    note: 'Hereford United was wound up in 2014; modern Hereford is a phoenix club.',
    sourceRefs: CLUB_SOURCE_REFS.herefordUnited,
  }),
  lineageAuditRule({
    clubKey: 'macclesfield town',
    observedNames: ['Macclesfield Town'],
    allowedSeasonRanges: [{ fromSeason: 1979, toSeason: 2020 }],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'Macclesfield Town was wound up in 2020.',
    sourceRefs: CLUB_SOURCE_REFS.macclesfieldTown,
  }),
  lineageAuditRule({
    clubKey: 'bury',
    observedNames: ['Bury'],
    allowedSeasonRanges: [{ fromSeason: 1894, toSeason: 2019 }],
    expectedStatus: { current: 'historical', reason: 'expelled' },
    note: 'Bury was expelled from the EFL in 2019; later football continued outside tracked coverage.',
    sourceRefs: CLUB_SOURCE_REFS.bury,
  }),
  lineageAuditRule({
    clubKey: 'bradford park avenue',
    observedNames: ['Bradford (Park Avenue)', 'Bradford Park Avenue'],
    allowedSeasonRanges: [
      { fromSeason: 1908, toSeason: 1974, label: 'original Football League identity' },
      { fromSeason: 1987, toSeason: null, label: 'same-name revived/phoenix identity' },
    ],
    expectedStatus: { current: 'historical', reason: 'liquidated' },
    note: 'Bradford (Park Avenue) includes a same-name revival; keep the historical/liquidated context explicit.',
    sourceRefs: CLUB_SOURCE_REFS.bradfordParkAvenue,
  }),
  lineageAuditRule({
    clubKey: 'farsley celtic',
    observedNames: ['Farsley Celtic'],
    allowedSeasonRanges: [
      { fromSeason: 2006, toSeason: 2009, label: 'pre-reform Conference identity' },
      { fromSeason: 2015, toSeason: 2025, label: 'name restored after reforming as Farsley AFC' },
    ],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'Farsley Celtic has fold/reform/name-return/dissolution lineage events and should remain defunct after 2025.',
    sourceRefs: CLUB_SOURCE_REFS.farsleyCeltic,
  }),
  lineageAuditRule({
    clubKey: 'darlington 1883',
    observedNames: ['Darlington'],
    allowedSeasonRanges: [
      { fromSeason: 1921, toSeason: 2011, label: 'Football League and Conference-era Darlington' },
      {
        fromSeason: 2012,
        toSeason: null,
        label: 'modern Darlington/Darlington 1883 successor name',
      },
    ],
    expectedStatus: { current: 'historical', reason: 'successor-active' },
    note: 'Rows named Darlington before 2010 belong to the old entity; Darlington 1883/modern Darlington belongs to the successor entity.',
    sourceRefs: CLUB_SOURCE_REFS.darlington,
  }),
  lineageAuditRule({
    clubKey: 'darlington',
    observedNames: ['Darlington 1883'],
    allowedSeasonRanges: [{ fromSeason: 2012, toSeason: 2017 }],
    expectedStatus: { current: 'active' },
    note: 'Darlington 1883 was the temporary name of the successor club before the FA approved the Darlington name again.',
    sourceRefs: CLUB_SOURCE_REFS.darlington,
  }),
  lineageAuditRule({
    clubKey: 'gateshead 1899',
    observedNames: ['South Shields', 'Gateshead'],
    allowedSeasonRanges: [
      {
        fromSeason: 1919,
        toSeason: 1959,
        label: 'South Shields/Gateshead Football League identity',
      },
      { fromSeason: 1979, toSeason: 2002, label: 'same-name lower-tier Gateshead identity' },
      {
        fromSeason: 2008,
        toSeason: null,
        label: 'current Gateshead or later South Shields tracked identity',
      },
    ],
    expectedStatus: { current: 'historical', reason: 'successor-active' },
    note: 'South Shields relocated to Gateshead in 1930; modern Gateshead and modern South Shields are separate later clubs.',
    sourceRefs: CLUB_SOURCE_REFS.gateshead,
  }),
  lineageAuditRule({
    clubKey: 'south shields',
    observedNames: ['South Shields'],
    allowedSeasonRanges: [
      { fromSeason: 1919, toSeason: 1929, label: 'pre-relocation South Shields identity' },
      { fromSeason: 2023, toSeason: null, label: 'modern South Shields tracked identity' },
    ],
    expectedStatus: { current: 'active' },
    note: 'Modern South Shields must remain separate from the South Shields identity that relocated to Gateshead.',
    sourceRefs: CLUB_SOURCE_REFS.gateshead,
  }),
  lineageAuditRule({
    clubKey: 'burton united',
    observedNames: ['Burton United'],
    allowedSeasonRanges: [{ fromSeason: 1901, toSeason: 1910 }],
    expectedStatus: { current: 'merged', reason: 'merged' },
    note: 'Burton United played its last competitive season in 1910 and legally ended through the later Burton All Saints merger.',
    sourceRefs: CLUB_SOURCE_REFS.burtonUnited,
  }),
  lineageAuditRule({
    clubKey: 'rotherham town',
    observedNames: ['Rotherham Town'],
    allowedSeasonRanges: [
      { fromSeason: 1893, toSeason: 1895, label: 'original Football League Rotherham Town' },
    ],
    expectedStatus: { current: 'defunct', reason: 'dissolved' },
    note: 'The tracked Rotherham Town row is the 1878 club, not the later Rotherham Town (1899) merger partner.',
    sourceRefs: CLUB_SOURCE_REFS.rotherhamTown1878,
  }),
  lineageAuditRule({
    clubKey: 'merthyr town',
    observedNames: ['Merthyr Town'],
    allowedSeasonRanges: [
      { fromSeason: 1920, toSeason: 1929, label: 'Football League-era Merthyr Town' },
      { fromSeason: 2010, toSeason: null, label: 'reformed Merthyr Town successor' },
    ],
    expectedStatus: { current: 'active', reason: 'successor-active' },
    note: 'Metadata spans original Merthyr Town, Merthyr Tydfil, and the reformed Merthyr Town successor lineage.',
    sourceRefs: CLUB_SOURCE_REFS.merthyrTown,
  }),
  lineageAuditRule({
    clubKey: 'northwich victoria',
    observedNames: ['Northwich Victoria'],
    allowedSeasonRanges: [
      { fromSeason: 1892, toSeason: 1893, label: 'Football League membership' },
      { fromSeason: 1979, toSeason: 2009, label: 'Alliance/Conference membership' },
    ],
    expectedStatus: { current: 'active', reason: 'not-in-tracked-leagues' },
    note: 'Active status means current club exists below tracked coverage, not continued Football League membership.',
    sourceRefs: CLUB_SOURCE_REFS.northwichVictoria,
  }),
  lineageAuditRule({
    clubKey: 'nelson',
    observedNames: ['Nelson'],
    allowedSeasonRanges: [{ fromSeason: 1921, toSeason: 1930 }],
    expectedStatus: { current: 'active', reason: 'not-in-tracked-leagues' },
    note: 'Active status means current club exists below tracked coverage after leaving the Football League.',
    sourceRefs: CLUB_SOURCE_REFS.nelson,
  }),
  lineageAuditRule({
    clubKey: 'durham city',
    observedNames: ['Durham City'],
    allowedSeasonRanges: [{ fromSeason: 1921, toSeason: 1927 }],
    expectedStatus: { current: 'active', reason: 'not-in-tracked-leagues' },
    note: 'Active status means current club exists below tracked coverage after leaving the Football League.',
    sourceRefs: CLUB_SOURCE_REFS.durhamCity,
  }),
  lineageAuditRule({
    clubKey: 'chesterfield town',
    observedNames: ['Chesterfield Town'],
    allowedSeasonRanges: [{ fromSeason: 1899, toSeason: 1908 }],
    expectedStatus: { current: 'defunct', reason: 'liquidated' },
    note: 'Chesterfield Town should stay separate from modern Chesterfield.',
    sourceRefs: CLUB_SOURCE_REFS.chesterfield,
  }),
  lineageAuditRule({
    clubKey: 'maidstone united 1897',
    observedNames: ['Maidstone United'],
    allowedSeasonRanges: [
      {
        fromSeason: 1979,
        toSeason: 1992,
        label: 'original Maidstone United Alliance/Football League identity',
      },
      { fromSeason: 2015, toSeason: null, label: 'modern Maidstone United tracked identity' },
    ],
    expectedStatus: { current: 'defunct', reason: 'liquidated' },
    note: 'Original Maidstone United and modern Maidstone United share a name but are separate identities.',
    sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
  }),
  lineageAuditRule({
    clubKey: 'maidstone united',
    observedNames: [],
    allowedSeasonRanges: [],
    expectedStatus: { current: 'active' },
    note: 'Modern Maidstone United should remain separate from the 1897 club.',
    sourceRefs: CLUB_SOURCE_REFS.maidstoneUnited1897,
  }),
  lineageAuditRule({
    clubKey: 'newport county 1912',
    observedNames: ['Newport County'],
    allowedSeasonRanges: [
      {
        fromSeason: 1920,
        toSeason: 1988,
        label: 'original Newport County Football League/Conference identity',
      },
      { fromSeason: 1989, toSeason: null, label: 'modern Newport County tracked identity' },
    ],
    expectedStatus: { current: 'defunct', reason: 'folded' },
    note: 'Original Newport County and modern Newport County share a name but are separate identities.',
    sourceRefs: CLUB_SOURCE_REFS.newportCounty,
  }),
  lineageAuditRule({
    clubKey: 'newport county',
    observedNames: [],
    allowedSeasonRanges: [],
    expectedStatus: { current: 'active' },
    note: 'Modern Newport County should remain separate from the 1912 club.',
    sourceRefs: CLUB_SOURCE_REFS.newportCounty,
  }),
  lineageAuditRule({
    clubKey: 'wimbledon',
    observedNames: ['Wimbledon'],
    allowedSeasonRanges: [{ fromSeason: 1977, toSeason: 2003 }],
    expectedStatus: { current: 'relocated', reason: 'relocated' },
    note: 'Wimbledon relocated to Milton Keynes; AFC Wimbledon is tracked separately as a supporter phoenix.',
    sourceRefs: CLUB_SOURCE_REFS.wimbledon,
  }),
  lineageAuditRule({
    clubKey: 'afc wimbledon',
    observedNames: ['AFC Wimbledon'],
    allowedSeasonRanges: [{ fromSeason: 2008, toSeason: null }],
    expectedStatus: { current: 'active' },
    note: 'AFC Wimbledon should remain separate from Wimbledon F.C. legal continuity.',
    sourceRefs: CLUB_SOURCE_REFS.afcWimbledon,
  }),
  lineageAuditRule({
    clubKey: 'milton keynes dons',
    observedNames: ['Milton Keynes Dons'],
    allowedSeasonRanges: [{ fromSeason: 2004, toSeason: null }],
    expectedStatus: { current: 'active' },
    note: 'Milton Keynes Dons should remain the relocation successor of Wimbledon F.C.',
    sourceRefs: CLUB_SOURCE_REFS.miltonKeynesDons,
  }),
]);

export function getCanonicalClubName(clubKey: string, fallbackName?: string) {
  return (
    CLUB_IDENTITY_RULES_BY_KEY.get(clubKey)?.canonicalName ||
    CLUB_CANONICAL_NAME_OVERRIDES[clubKey] ||
    fallbackName
  );
}

export function getClubIdentitySourceRefs(clubKey: string) {
  return CLUB_IDENTITY_RULES_BY_KEY.get(clubKey)?.sourceRefs || Object.freeze([]);
}

export function getClubLifecycleRule(clubKey: string) {
  return CLUB_LIFECYCLE_RULES_BY_KEY.get(clubKey) || null;
}

export default {
  CLUB_IDENTITY_RULES,
  CLUB_LIFECYCLE_RULES,
  CLUB_LINEAGE_AUDIT_RULES,
  CLUB_RELATIONSHIP_RULES,
  TEMPORAL_CLUB_IDENTITY_RULES,
  getCanonicalClubName,
  getClubIdentitySourceRefs,
  getClubLifecycleRule,
};
