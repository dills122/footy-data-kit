# Verifier findings

The standings audit ran against all six JSON exports at [v1.4.0 baseline ed9d9dc](https://github.com/dills122/footy-data-kit/tree/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/data-output). The table groups identical observations across exports and their minified copies. Each source link pins the page revision retrieved for follow-up. The exports do not record their original scrape revisions.

Run `pnpm wiki:verify` to report warnings or `node wikipedia/data/verify-football-data.js --strict data-output` to fail on them. An unexplained points difference may be a legitimate deduction whose footnote is absent from the row. Membership findings compare club identities in the following season, including parallel divisions. Election, transfers, and administrative moves require source review before changing any flag.

The season-rule configuration currently gives explicit tier counts for 1989 tier 2 and 2019 tiers 3 and 4. Elsewhere the verifier compares individual movements with membership when the adjacent level is covered. The Alliance Premier League awarded two points for a home win and three for an away win from 1983–84 through 1985–86. Total wins in the export constrain the possible points to that interval. [League announcement](https://www.wfchistory.com/wp-content/uploads/2020/06/19830823_Wealdstone_v_Yeovil_Town_Match_Programme.pdf#page=15)

Of the original 185 points observations, row-linked deductions explain 180 and source-specific adjustments explain three. The corrected Football Alliance table resolves one duplicate row. Only Solihull Moors remains open: the table prints 56 against 60 earned, and the footnote explains three points. [Solihull follow-up #162](https://github.com/dills122/footy-data-kit/issues/162)

## Duplicate Sunderland row resolved by #164

The original promotion export repeated the 1890–91 Football League table in tier 2. Sunderland’s two-point penalty belonged in tier 1. The corrected tier 2 table now lists the Football Alliance clubs. [Table correction #164](https://github.com/dills122/footy-data-kit/pull/164)

| Season | Tier  | Division | Club       | Check  | Expected | Actual | Exports   | Source revision                                                     |
| ------ | ----- | -------- | ---------- | ------ | -------- | ------ | --------- | ------------------------------------------------------------------- |
| 1890   | tier2 | —        | Sunderland | points | 25       | 23     | promotion | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |

## Open observations

| Season | Tier  | Division, if any | Club                | Check         | Expected by invariant | Observed export value | Exports            | Source revision                                                     |
| ------ | ----- | ---------------- | ------------------- | ------------- | --------------------- | --------------------- | ------------------ | ------------------------------------------------------------------- |
| 1890   | tier2 | —                | Stoke               | promoted-list | false                 | true                  | combined, overview | [1340095383](https://en.wikipedia.org/w/index.php?oldid=1340095383) |
| 1890   | tier2 | —                | Darwen              | promoted-list | false                 | true                  | combined, overview | [1340095383](https://en.wikipedia.org/w/index.php?oldid=1340095383) |
| 2004   | tier5 | —                | Forest Green Rovers | outcome-note  | outcome explanation   | absent                | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2012   | tier6 | north            | Solihull Moors      | points        | 60                    | 56                    | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2018   | tier5 | —                | Aldershot Town      | outcome-note  | outcome explanation   | absent                | combined, overview | [1374529061](https://en.wikipedia.org/w/index.php?oldid=1374529061) |

## Resolved builder membership observations

Of the 93 observations, #164 resolved 84 duplicate-table comparisons in 1888–91. The six 1892–96 promotion-source test-match rows and both 1987 Chelsea source rows now use the relegation marker from the table legend. In 1989 the promotion source records Swindon Town as the play-off winner but disqualifies it from promotion in a footnote. Sunderland carries the promotion marker. [Builder follow-up #163](https://github.com/dills122/footy-data-kit/issues/163)

| Season | Tier  | Division, if any | Club                    | Check                | Expected by invariant | Observed export value | Exports            | Source revision                                                     |
| ------ | ----- | ---------------- | ----------------------- | -------------------- | --------------------- | --------------------- | ------------------ | ------------------------------------------------------------------- |
| 1987   | tier1 | —                | Chelsea                 | relegated-membership | outside tier2         | present               | combined, overview | [1368673641](https://en.wikipedia.org/w/index.php?oldid=1368673641) |
| 1888   | tier1 | —                | Preston North End       | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Aston Villa             | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Wolverhampton Wanderers | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Blackburn Rovers        | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Bolton Wanderers        | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | West Bromwich Albion    | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Accrington              | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Everton                 | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Burnley                 | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Derby County            | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Notts County            | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier1 | —                | Stoke                   | relegated-membership | outside tier2         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Preston North End       | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Aston Villa             | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Wolverhampton Wanderers | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Blackburn Rovers        | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Bolton Wanderers        | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | West Bromwich Albion    | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Accrington              | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Everton                 | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Burnley                 | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Derby County            | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Notts County            | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1888   | tier2 | —                | Stoke                   | promoted-membership  | outside tier1         | present               | promotion          | [1372347065](https://en.wikipedia.org/w/index.php?oldid=1372347065) |
| 1889   | tier1 | —                | Preston North End       | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Everton                 | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Blackburn Rovers        | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Wolverhampton Wanderers | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | West Bromwich Albion    | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Accrington              | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Derby County            | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Aston Villa             | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Bolton Wanderers        | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Notts County            | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Burnley                 | relegated-membership | outside tier2         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier1 | —                | Stoke                   | relegated-membership | in tier2              | absent                | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Preston North End       | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Everton                 | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Blackburn Rovers        | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Wolverhampton Wanderers | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | West Bromwich Albion    | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Accrington              | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Derby County            | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Aston Villa             | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Bolton Wanderers        | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Notts County            | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1889   | tier2 | —                | Burnley                 | promoted-membership  | outside tier1         | present               | promotion          | [1341756913](https://en.wikipedia.org/w/index.php?oldid=1341756913) |
| 1890   | tier1 | —                | Everton                 | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Preston North End       | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Notts County            | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Wolverhampton Wanderers | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Bolton Wanderers        | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Blackburn Rovers        | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Sunderland              | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Burnley                 | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Aston Villa             | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Accrington              | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | Derby County            | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier1 | —                | West Bromwich Albion    | relegated-membership | outside tier2         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Everton                 | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Preston North End       | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Notts County            | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Wolverhampton Wanderers | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Bolton Wanderers        | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Blackburn Rovers        | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Sunderland              | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Burnley                 | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Aston Villa             | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Accrington              | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | Derby County            | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1890   | tier2 | —                | West Bromwich Albion    | promoted-membership  | outside tier1         | present               | promotion          | [1367075719](https://en.wikipedia.org/w/index.php?oldid=1367075719) |
| 1891   | tier2 | —                | Sunderland              | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Preston North End       | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Bolton Wanderers        | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Aston Villa             | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Everton                 | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Wolverhampton Wanderers | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Burnley                 | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Notts County            | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Blackburn Rovers        | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Derby County            | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Accrington              | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | West Bromwich Albion    | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1891   | tier2 | —                | Stoke                   | promoted-membership  | outside tier1         | present               | promotion          | [1366554839](https://en.wikipedia.org/w/index.php?oldid=1366554839) |
| 1892   | tier1 | —                | Notts County            | relegated-membership | outside tier2         | present               | promotion          | [1387075400](https://en.wikipedia.org/w/index.php?oldid=1387075400) |
| 1893   | tier1 | —                | Darwen                  | relegated-membership | outside tier2         | present               | promotion          | [1368554703](https://en.wikipedia.org/w/index.php?oldid=1368554703) |
| 1893   | tier1 | —                | Newton Heath            | relegated-membership | outside tier2         | present               | promotion          | [1368554703](https://en.wikipedia.org/w/index.php?oldid=1368554703) |
| 1894   | tier1 | —                | Liverpool               | relegated-membership | outside tier2         | present               | promotion          | [1368554799](https://en.wikipedia.org/w/index.php?oldid=1368554799) |
| 1895   | tier1 | —                | Small Heath             | relegated-membership | outside tier2         | present               | promotion          | [1366555030](https://en.wikipedia.org/w/index.php?oldid=1366555030) |
| 1896   | tier1 | —                | Burnley                 | relegated-membership | outside tier2         | present               | promotion          | [1383171976](https://en.wikipedia.org/w/index.php?oldid=1383171976) |
| 1987   | tier1 | —                | Chelsea                 | relegated-membership | outside tier2         | present               | promotion          | [1384533447](https://en.wikipedia.org/w/index.php?oldid=1384533447) |
| 1989   | tier2 | —                | Swindon Town            | promoted-membership  | in tier1              | absent                | promotion          | [1365423749](https://en.wikipedia.org/w/index.php?oldid=1365423749) |

## Resolved row-linked points deductions

The linked standings explain these previously reported differences. Expected and actual are the unadjusted and printed points totals.

| Season | Tier  | Division         | Club                   | Check  | Expected | Actual | Exports            | Source revision                                                     |
| ------ | ----- | ---------------- | ---------------------- | ------ | -------- | ------ | ------------------ | ------------------------------------------------------------------- |
| 1890   | tier2 | —                | Nottingham Forest      | points | 25       | 23     | combined, overview | [1340095383](https://en.wikipedia.org/w/index.php?oldid=1340095383) |
| 1891   | tier2 | —                | Grimsby Town           | points | 18       | 16     | combined, overview | [1383714976](https://en.wikipedia.org/w/index.php?oldid=1383714976) |
| 1891   | tier2 | —                | Birmingham St George's | points | 13       | 11     | combined, overview | [1383714976](https://en.wikipedia.org/w/index.php?oldid=1383714976) |
| 1926   | tier3 | north            | Stockport County       | points | 51       | 49     | combined, overview | [1340095492](https://en.wikipedia.org/w/index.php?oldid=1340095492) |
| 1967   | tier3 | —                | Peterborough United    | points | 50       | 31     | combined, overview | [1340095618](https://en.wikipedia.org/w/index.php?oldid=1340095618) |
| 1973   | tier4 | —                | Newport County         | points | 46       | 45     | combined, overview | [1340095631](https://en.wikipedia.org/w/index.php?oldid=1340095631) |
| 1979   | tier6 | southern-midland | Gloucester City        | points | 34       | 32     | combined, overview | [1344892774](https://en.wikipedia.org/w/index.php?oldid=1344892774) |
| 1979   | tier6 | isthmian-premier | Tilbury                | points | 32       | 30     | combined, overview | [1344892804](https://en.wikipedia.org/w/index.php?oldid=1344892804) |
| 1980   | tier6 | isthmian-premier | Barking                | points | 51       | 49     | combined, overview | [1344892718](https://en.wikipedia.org/w/index.php?oldid=1344892718) |
| 1980   | tier6 | isthmian-premier | Woking                 | points | 40       | 37     | combined, overview | [1344892718](https://en.wikipedia.org/w/index.php?oldid=1344892718) |
| 1981   | tier3 | —                | Bristol Rovers         | points | 63       | 61     | combined, overview | [1365615972](https://en.wikipedia.org/w/index.php?oldid=1365615972) |
| 1981   | tier4 | —                | Mansfield Town         | points | 49       | 47     | combined, overview | [1365615972](https://en.wikipedia.org/w/index.php?oldid=1365615972) |
| 1982   | tier4 | —                | Blackpool              | points | 51       | 49     | combined, overview | [1372823543](https://en.wikipedia.org/w/index.php?oldid=1372823543) |
| 1982   | tier6 | southern-premier | Witney Town            | points | 49       | 47     | combined, overview | [1344892532](https://en.wikipedia.org/w/index.php?oldid=1344892532) |
| 1983   | tier6 | northern-premier | Mossley                | points | 36       | 33     | combined, overview | [1344892445](https://en.wikipedia.org/w/index.php?oldid=1344892445) |
| 1983   | tier6 | isthmian-premier | Wokingham Town         | points | 64       | 61     | combined, overview | [1344892481](https://en.wikipedia.org/w/index.php?oldid=1344892481) |
| 1984   | tier6 | northern-premier | Grantham               | points | 37       | 36     | combined, overview | [1344892284](https://en.wikipedia.org/w/index.php?oldid=1344892284) |
| 1984   | tier6 | isthmian-premier | Croydon                | points | 57       | 54     | combined, overview | [1363978880](https://en.wikipedia.org/w/index.php?oldid=1363978880) |
| 1984   | tier6 | isthmian-premier | Billericay Town        | points | 47       | 46     | combined, overview | [1363978880](https://en.wikipedia.org/w/index.php?oldid=1363978880) |
| 1985   | tier6 | northern-premier | Workington             | points | 60       | 59     | combined, overview | [1344892184](https://en.wikipedia.org/w/index.php?oldid=1344892184) |
| 1985   | tier6 | northern-premier | Witton Albion          | points | 58       | 57     | combined, overview | [1344892184](https://en.wikipedia.org/w/index.php?oldid=1344892184) |
| 1985   | tier6 | northern-premier | Horwich RMI            | points | 51       | 50     | combined, overview | [1344892184](https://en.wikipedia.org/w/index.php?oldid=1344892184) |
| 1985   | tier6 | northern-premier | Goole Town             | points | 32       | 31     | combined, overview | [1344892184](https://en.wikipedia.org/w/index.php?oldid=1344892184) |
| 1985   | tier6 | isthmian-premier | Bognor Regis Town      | points | 51       | 48     | combined, overview | [1344892192](https://en.wikipedia.org/w/index.php?oldid=1344892192) |
| 1986   | tier6 | northern-premier | Workington             | points | 29       | 28     | combined, overview | [1344892099](https://en.wikipedia.org/w/index.php?oldid=1344892099) |
| 1986   | tier6 | northern-premier | Horwich RMI            | points | 21       | 20     | combined, overview | [1344892099](https://en.wikipedia.org/w/index.php?oldid=1344892099) |
| 1987   | tier4 | —                | Tranmere Rovers        | points | 66       | 64     | combined, overview | [1368673641](https://en.wikipedia.org/w/index.php?oldid=1368673641) |
| 1987   | tier4 | —                | Halifax Town           | points | 56       | 55     | combined, overview | [1368673641](https://en.wikipedia.org/w/index.php?oldid=1368673641) |
| 1988   | tier6 | northern-premier | Morecambe              | points | 48       | 47     | combined, overview | [1344891924](https://en.wikipedia.org/w/index.php?oldid=1344891924) |
| 1988   | tier6 | northern-premier | Shepshed Charterhouse  | points | 50       | 44     | combined, overview | [1344891924](https://en.wikipedia.org/w/index.php?oldid=1344891924) |
| 1989   | tier6 | northern-premier | Horwich RMI            | points | 58       | 55     | combined, overview | [1344891822](https://en.wikipedia.org/w/index.php?oldid=1344891822) |
| 1989   | tier6 | northern-premier | Rhyl                   | points | 31       | 30     | combined, overview | [1344891822](https://en.wikipedia.org/w/index.php?oldid=1344891822) |
| 1989   | tier6 | southern-premier | Worcester City         | points | 55       | 54     | combined, overview | [1344891830](https://en.wikipedia.org/w/index.php?oldid=1344891830) |
| 1989   | tier6 | isthmian-premier | Carshalton Athletic    | points | 62       | 59     | combined, overview | [1344891834](https://en.wikipedia.org/w/index.php?oldid=1344891834) |
| 1990   | tier1 | —                | Arsenal                | points | 85       | 83     | combined, overview | [1384525634](https://en.wikipedia.org/w/index.php?oldid=1384525634) |
| 1990   | tier1 | —                | Manchester United      | points | 60       | 59     | combined, overview | [1384525634](https://en.wikipedia.org/w/index.php?oldid=1384525634) |
| 1990   | tier6 | northern-premier | Buxton                 | points | 62       | 59     | combined, overview | [1344747576](https://en.wikipedia.org/w/index.php?oldid=1344747576) |
| 1990   | tier6 | northern-premier | Mossley                | points | 49       | 45     | combined, overview | [1344747576](https://en.wikipedia.org/w/index.php?oldid=1344747576) |
| 1990   | tier6 | isthmian-premier | Staines Town           | points | 40       | 39     | combined, overview | [1358466928](https://en.wikipedia.org/w/index.php?oldid=1358466928) |
| 1992   | tier6 | northern-premier | Matlock Town           | points | 50       | 47     | combined, overview | [1344747399](https://en.wikipedia.org/w/index.php?oldid=1344747399) |
| 1992   | tier6 | southern-premier | Bashley                | points | 62       | 59     | combined, overview | [1370884902](https://en.wikipedia.org/w/index.php?oldid=1370884902) |
| 1992   | tier6 | southern-premier | Atherstone United      | points | 53       | 50     | combined, overview | [1370884902](https://en.wikipedia.org/w/index.php?oldid=1370884902) |
| 1992   | tier6 | southern-premier | Weymouth               | points | 25       | 23     | combined, overview | [1370884902](https://en.wikipedia.org/w/index.php?oldid=1370884902) |
| 1992   | tier5 | —                | Dagenham & Redbridge   | points | 68       | 67     | combined, overview | [1377843768](https://en.wikipedia.org/w/index.php?oldid=1377843768) |
| 1993   | tier6 | northern-premier | Horwich RMI            | points | 36       | 35     | combined, overview | [1344746028](https://en.wikipedia.org/w/index.php?oldid=1344746028) |
| 1993   | tier6 | northern-premier | Bridlington Town       | points | 31       | 28     | combined, overview | [1344746028](https://en.wikipedia.org/w/index.php?oldid=1344746028) |
| 1993   | tier5 | —                | Merthyr Tydfil         | points | 51       | 49     | combined, overview | [1377847941](https://en.wikipedia.org/w/index.php?oldid=1377847941) |
| 1994   | tier6 | northern-premier | Bishop Auckland        | points | 60       | 57     | combined, overview | [1344745958](https://en.wikipedia.org/w/index.php?oldid=1344745958) |
| 1994   | tier6 | southern-premier | Corby Town             | points | 22       | 21     | combined, overview | [1344745957](https://en.wikipedia.org/w/index.php?oldid=1344745957) |
| 1994   | tier5 | —                | Yeovil Town            | points | 38       | 37     | combined, overview | [1377847342](https://en.wikipedia.org/w/index.php?oldid=1377847342) |
| 1995   | tier6 | northern-premier | Accrington Stanley     | points | 65       | 62     | combined, overview | [1344745879](https://en.wikipedia.org/w/index.php?oldid=1344745879) |
| 1995   | tier6 | northern-premier | Frickley Athletic      | points | 47       | 44     | combined, overview | [1344745879](https://en.wikipedia.org/w/index.php?oldid=1344745879) |
| 1996   | tier1 | —                | Middlesbrough          | points | 42       | 39     | combined, overview | [1377006517](https://en.wikipedia.org/w/index.php?oldid=1377006517) |
| 1996   | tier4 | —                | Brighton & Hove Albion | points | 49       | 47     | combined, overview | [1377006517](https://en.wikipedia.org/w/index.php?oldid=1377006517) |
| 1997   | tier4 | —                | Leyton Orient          | points | 69       | 66     | combined, overview | [1360139288](https://en.wikipedia.org/w/index.php?oldid=1360139288) |
| 1997   | tier6 | northern-premier | Spennymoor United      | points | 53       | 52     | combined, overview | [1344745708](https://en.wikipedia.org/w/index.php?oldid=1344745708) |
| 1997   | tier6 | northern-premier | Blyth Spartans         | points | 49       | 39     | combined, overview | [1344745708](https://en.wikipedia.org/w/index.php?oldid=1344745708) |
| 1998   | tier6 | southern-premier | Bromsgrove Rovers      | points | 31       | 30     | combined, overview | [1371421408](https://en.wikipedia.org/w/index.php?oldid=1371421408) |
| 1999   | tier6 | northern-premier | Spennymoor United      | points | 43       | 42     | combined, overview | [1344745503](https://en.wikipedia.org/w/index.php?oldid=1344745503) |
| 2000   | tier4 | —                | Chesterfield           | points | 89       | 80     | combined, overview | [1360110275](https://en.wikipedia.org/w/index.php?oldid=1360110275) |
| 2000   | tier6 | northern-premier | Spennymoor United      | points | 17       | 16     | combined, overview | [1344745394](https://en.wikipedia.org/w/index.php?oldid=1344745394) |
| 2000   | tier6 | southern-premier | Bath City              | points | 58       | 55     | combined, overview | [1344745398](https://en.wikipedia.org/w/index.php?oldid=1344745398) |
| 2000   | tier6 | southern-premier | Fisher Athletic        | points | 42       | 39     | combined, overview | [1344745398](https://en.wikipedia.org/w/index.php?oldid=1344745398) |
| 2001   | tier6 | northern-premier | Frickley Athletic      | points | 59       | 58     | combined, overview | [1344745328](https://en.wikipedia.org/w/index.php?oldid=1344745328) |
| 2001   | tier6 | northern-premier | Bamber Bridge          | points | 31       | 30     | combined, overview | [1344745328](https://en.wikipedia.org/w/index.php?oldid=1344745328) |
| 2001   | tier5 | —                | Scarborough            | points | 56       | 55     | combined, overview | [1376647305](https://en.wikipedia.org/w/index.php?oldid=1376647305) |
| 2002   | tier4 | —                | Boston United          | points | 58       | 54     | combined, overview | [1386588643](https://en.wikipedia.org/w/index.php?oldid=1386588643) |
| 2003   | tier6 | isthmian-premier | Hornchurch             | points | 83       | 82     | combined, overview | [1344745140](https://en.wikipedia.org/w/index.php?oldid=1344745140) |
| 2003   | tier5 | —                | Burton Albion          | points | 52       | 51     | combined, overview | [1376645691](https://en.wikipedia.org/w/index.php?oldid=1376645691) |
| 2004   | tier3 | —                | Wrexham                | points | 53       | 43     | combined, overview | [1364473028](https://en.wikipedia.org/w/index.php?oldid=1364473028) |
| 2004   | tier4 | —                | Cambridge United       | points | 40       | 30     | combined, overview | [1364473028](https://en.wikipedia.org/w/index.php?oldid=1364473028) |
| 2004   | tier5 | —                | Tamworth               | points | 53       | 50     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier5 | —                | Northwich Victoria     | points | 52       | 42     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier6 | north            | Redditch United        | points | 62       | 59     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier6 | north            | Worksop Town           | points | 60       | 50     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier6 | south            | Hornchurch             | points | 61       | 51     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier6 | south            | Margate                | points | 44       | 34     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2004   | tier6 | south            | Redbridge              | points | 36       | 33     | combined, overview | [1379544982](https://en.wikipedia.org/w/index.php?oldid=1379544982) |
| 2005   | tier4 | —                | Bury                   | points | 53       | 52     | combined, overview | [1356277710](https://en.wikipedia.org/w/index.php?oldid=1356277710) |
| 2005   | tier5 | —                | Altrincham             | points | 41       | 23     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier6 | north            | Leigh RMI              | points | 40       | 39     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier6 | south            | Weymouth               | points | 94       | 90     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier6 | south            | Havant & Waterlooville | points | 73       | 70     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier6 | south            | Cambridge City         | points | 70       | 67     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier6 | south            | Maidenhead United      | points | 33       | 31     | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2006   | tier2 | —                | Leeds United           | points | 46       | 36     | combined, overview | [1389080038](https://en.wikipedia.org/w/index.php?oldid=1389080038) |
| 2006   | tier3 | —                | Rotherham United       | points | 48       | 38     | combined, overview | [1389080038](https://en.wikipedia.org/w/index.php?oldid=1389080038) |
| 2006   | tier4 | —                | Boston United          | points | 46       | 36     | combined, overview | [1389080038](https://en.wikipedia.org/w/index.php?oldid=1389080038) |
| 2006   | tier5 | —                | Crawley Town           | points | 63       | 53     | combined, overview | [1376646326](https://en.wikipedia.org/w/index.php?oldid=1376646326) |
| 2006   | tier6 | north            | Scarborough            | points | 55       | 45     | combined, overview | [1376646326](https://en.wikipedia.org/w/index.php?oldid=1376646326) |
| 2006   | tier6 | north            | Lancaster City         | points | 11       | 1      | combined, overview | [1376646326](https://en.wikipedia.org/w/index.php?oldid=1376646326) |
| 2006   | tier6 | south            | Farnborough Town       | points | 65       | 55     | combined, overview | [1376646326](https://en.wikipedia.org/w/index.php?oldid=1376646326) |
| 2007   | tier3 | —                | Leeds United           | points | 91       | 76     | combined, overview | [1386945136](https://en.wikipedia.org/w/index.php?oldid=1386945136) |
| 2007   | tier3 | —                | AFC Bournemouth        | points | 58       | 48     | combined, overview | [1386945136](https://en.wikipedia.org/w/index.php?oldid=1386945136) |
| 2007   | tier3 | —                | Luton Town             | points | 43       | 33     | combined, overview | [1386945136](https://en.wikipedia.org/w/index.php?oldid=1386945136) |
| 2007   | tier4 | —                | Rotherham United       | points | 74       | 64     | combined, overview | [1386945136](https://en.wikipedia.org/w/index.php?oldid=1386945136) |
| 2007   | tier5 | —                | Crawley Town           | points | 66       | 60     | combined, overview | [1385671825](https://en.wikipedia.org/w/index.php?oldid=1385671825) |
| 2007   | tier5 | —                | Halifax Town           | points | 52       | 42     | combined, overview | [1385671825](https://en.wikipedia.org/w/index.php?oldid=1385671825) |
| 2008   | tier2 | —                | Crystal Palace         | points | 57       | 56     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier3 | —                | Stockport County       | points | 60       | 50     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier4 | —                | Darlington             | points | 72       | 62     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier4 | —                | Rotherham United       | points | 75       | 58     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier4 | —                | Bournemouth            | points | 63       | 46     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier4 | —                | Luton Town             | points | 56       | 26     | combined, overview | [1379400121](https://en.wikipedia.org/w/index.php?oldid=1379400121) |
| 2008   | tier5 | —                | Oxford United          | points | 82       | 77     | combined, overview | [1388355611](https://en.wikipedia.org/w/index.php?oldid=1388355611) |
| 2008   | tier5 | —                | Crawley Town           | points | 71       | 70     | combined, overview | [1388355611](https://en.wikipedia.org/w/index.php?oldid=1388355611) |
| 2008   | tier5 | —                | Mansfield Town         | points | 66       | 62     | combined, overview | [1388355611](https://en.wikipedia.org/w/index.php?oldid=1388355611) |
| 2008   | tier6 | south            | Bognor Regis Town      | points | 33       | 26     | combined, overview | [1388355611](https://en.wikipedia.org/w/index.php?oldid=1388355611) |
| 2009   | tier1 | —                | Portsmouth             | points | 28       | 19     | combined, overview | [1384394885](https://en.wikipedia.org/w/index.php?oldid=1384394885) |
| 2009   | tier2 | —                | Crystal Palace         | points | 59       | 49     | combined, overview | [1384394885](https://en.wikipedia.org/w/index.php?oldid=1384394885) |
| 2009   | tier3 | —                | Southampton            | points | 83       | 73     | combined, overview | [1384394885](https://en.wikipedia.org/w/index.php?oldid=1384394885) |
| 2009   | tier3 | —                | Hartlepool United      | points | 53       | 50     | combined, overview | [1384394885](https://en.wikipedia.org/w/index.php?oldid=1384394885) |
| 2009   | tier5 | —                | Salisbury City         | points | 68       | 58     | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2009   | tier5 | —                | Gateshead              | points | 46       | 45     | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2009   | tier5 | —                | Grays Athletic         | points | 28       | 26     | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2009   | tier6 | north            | Northwich Victoria     | points | 58       | 48     | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2010   | tier3 | —                | Plymouth Argyle        | points | 52       | 42     | combined, overview | [1381695698](https://en.wikipedia.org/w/index.php?oldid=1381695698) |
| 2010   | tier4 | —                | Torquay United         | points | 69       | 68     | combined, overview | [1381695698](https://en.wikipedia.org/w/index.php?oldid=1381695698) |
| 2010   | tier4 | —                | Hereford United        | points | 53       | 50     | combined, overview | [1381695698](https://en.wikipedia.org/w/index.php?oldid=1381695698) |
| 2010   | tier5 | —                | Kidderminster Harriers | points | 77       | 72     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier5 | —                | Rushden & Diamonds     | points | 62       | 57     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier5 | —                | Kettering Town         | points | 58       | 56     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier5 | —                | Histon                 | points | 33       | 28     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier6 | north            | Redditch United        | points | 14       | 9      | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier6 | south            | Welling United         | points | 80       | 75     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2010   | tier6 | south            | St Albans City         | points | 34       | 24     | combined, overview | [1370728225](https://en.wikipedia.org/w/index.php?oldid=1370728225) |
| 2011   | tier2 | —                | Portsmouth             | points | 50       | 40     | combined, overview | [1376275552](https://en.wikipedia.org/w/index.php?oldid=1376275552) |
| 2011   | tier4 | —                | Port Vale              | points | 69       | 59     | combined, overview | [1376275552](https://en.wikipedia.org/w/index.php?oldid=1376275552) |
| 2011   | tier5 | —                | Darlington             | points | 46       | 36     | combined, overview | [1370728524](https://en.wikipedia.org/w/index.php?oldid=1370728524) |
| 2011   | tier5 | —                | Kettering Town         | points | 33       | 30     | combined, overview | [1370728524](https://en.wikipedia.org/w/index.php?oldid=1370728524) |
| 2011   | tier6 | north            | Nuneaton Town          | points | 78       | 72     | combined, overview | [1370728524](https://en.wikipedia.org/w/index.php?oldid=1370728524) |
| 2011   | tier6 | south            | Farnborough            | points | 51       | 46     | combined, overview | [1370728524](https://en.wikipedia.org/w/index.php?oldid=1370728524) |
| 2012   | tier3 | —                | Coventry City          | points | 65       | 55     | combined, overview | [1386678142](https://en.wikipedia.org/w/index.php?oldid=1386678142) |
| 2012   | tier3 | —                | Portsmouth             | points | 42       | 32     | combined, overview | [1386678142](https://en.wikipedia.org/w/index.php?oldid=1386678142) |
| 2012   | tier6 | north            | Workington             | points | 56       | 52     | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2012   | tier6 | north            | Hinckley United        | points | 13       | 7      | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2012   | tier6 | south            | Salisbury City         | points | 83       | 82     | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2012   | tier6 | south            | Farnborough            | points | 64       | 50     | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2012   | tier6 | south            | Truro City             | points | 35       | 25     | combined, overview | [1377841759](https://en.wikipedia.org/w/index.php?oldid=1377841759) |
| 2013   | tier3 | —                | Coventry City          | points | 61       | 51     | combined, overview | [1387828381](https://en.wikipedia.org/w/index.php?oldid=1387828381) |
| 2013   | tier4 | —                | AFC Wimbledon          | points | 56       | 53     | combined, overview | [1387828381](https://en.wikipedia.org/w/index.php?oldid=1387828381) |
| 2013   | tier5 | —                | Alfreton Town          | points | 70       | 67     | combined, overview | [1379205666](https://en.wikipedia.org/w/index.php?oldid=1379205666) |
| 2013   | tier5 | —                | Aldershot Town         | points | 61       | 51     | combined, overview | [1379205666](https://en.wikipedia.org/w/index.php?oldid=1379205666) |
| 2013   | tier6 | north            | Harrogate Town         | points | 66       | 63     | combined, overview | [1379205666](https://en.wikipedia.org/w/index.php?oldid=1379205666) |
| 2013   | tier6 | north            | Oxford City            | points | 40       | 37     | combined, overview | [1379205666](https://en.wikipedia.org/w/index.php?oldid=1379205666) |
| 2014   | tier2 | —                | Rotherham United       | points | 49       | 46     | combined, overview | [1386681772](https://en.wikipedia.org/w/index.php?oldid=1386681772) |
| 2014   | tier5 | —                | Forest Green Rovers    | points | 82       | 79     | combined, overview | [1370730697](https://en.wikipedia.org/w/index.php?oldid=1370730697) |
| 2014   | tier5 | —                | AFC Telford United     | points | 39       | 36     | combined, overview | [1370730697](https://en.wikipedia.org/w/index.php?oldid=1370730697) |
| 2014   | tier5 | —                | Nuneaton Town          | points | 39       | 36     | combined, overview | [1370730697](https://en.wikipedia.org/w/index.php?oldid=1370730697) |
| 2015   | tier3 | —                | Bury                   | points | 60       | 57     | combined, overview | [1387829250](https://en.wikipedia.org/w/index.php?oldid=1387829250) |
| 2015   | tier6 | north            | Nuneaton Town          | points | 73       | 70     | combined, overview | [1370731458](https://en.wikipedia.org/w/index.php?oldid=1370731458) |
| 2017   | tier6 | south            | Braintree Town         | points | 70       | 69     | combined, overview | [1370733571](https://en.wikipedia.org/w/index.php?oldid=1370733571) |
| 2018   | tier2 | —                | Birmingham City        | points | 61       | 52     | combined, overview | [1389499366](https://en.wikipedia.org/w/index.php?oldid=1389499366) |
| 2018   | tier5 | —                | Gateshead              | points | 66       | 57     | combined, overview | [1374529061](https://en.wikipedia.org/w/index.php?oldid=1374529061) |
| 2018   | tier5 | —                | Braintree Town         | points | 41       | 38     | combined, overview | [1374529061](https://en.wikipedia.org/w/index.php?oldid=1374529061) |
| 2018   | tier6 | south            | Concord Rangers        | points | 73       | 70     | combined, overview | [1374529061](https://en.wikipedia.org/w/index.php?oldid=1374529061) |
| 2019   | tier2 | —                | Wigan Athletic         | points | 59       | 47     | combined, overview | [1384538793](https://en.wikipedia.org/w/index.php?oldid=1384538793) |
| 2019   | tier3 | —                | Bolton Wanderers       | points | 26       | 14     | combined, overview | [1384538793](https://en.wikipedia.org/w/index.php?oldid=1384538793) |
| 2019   | tier3 | —                | Bury                   | points | 0        | -12    | combined, overview | [1384538793](https://en.wikipedia.org/w/index.php?oldid=1384538793) |
| 2020   | tier2 | —                | Sheffield Wednesday    | points | 47       | 41     | combined, overview | [1384556806](https://en.wikipedia.org/w/index.php?oldid=1384556806) |
| 2021   | tier2 | —                | Reading                | points | 47       | 41     | combined, overview | [1387575489](https://en.wikipedia.org/w/index.php?oldid=1387575489) |
| 2021   | tier2 | —                | Derby County           | points | 55       | 34     | combined, overview | [1387575489](https://en.wikipedia.org/w/index.php?oldid=1387575489) |
| 2021   | tier5 | —                | Dover Athletic         | points | 13       | 1      | combined, overview | [1385844043](https://en.wikipedia.org/w/index.php?oldid=1385844043) |
| 2022   | tier2 | —                | Reading                | points | 50       | 44     | combined, overview | [1384548737](https://en.wikipedia.org/w/index.php?oldid=1384548737) |
| 2022   | tier2 | —                | Wigan Athletic         | points | 45       | 39     | combined, overview | [1384548737](https://en.wikipedia.org/w/index.php?oldid=1384548737) |
| 2022   | tier6 | south            | Welling United         | points | 59       | 58     | combined, overview | [1385494425](https://en.wikipedia.org/w/index.php?oldid=1385494425) |
| 2022   | tier5 | —                | Gateshead              | points | 60       | 59     | combined, overview | [1385494425](https://en.wikipedia.org/w/index.php?oldid=1385494425) |
| 2023   | tier1 | —                | Everton                | points | 48       | 40     | combined, overview | [1385542614](https://en.wikipedia.org/w/index.php?oldid=1385542614) |
| 2023   | tier1 | —                | Nottingham Forest      | points | 36       | 32     | combined, overview | [1385542614](https://en.wikipedia.org/w/index.php?oldid=1385542614) |
| 2023   | tier3 | —                | Wigan Athletic         | points | 70       | 62     | combined, overview | [1385542614](https://en.wikipedia.org/w/index.php?oldid=1385542614) |
| 2023   | tier3 | —                | Reading                | points | 59       | 53     | combined, overview | [1385542614](https://en.wikipedia.org/w/index.php?oldid=1385542614) |
| 2023   | tier4 | —                | Morecambe              | points | 61       | 58     | combined, overview | [1385542614](https://en.wikipedia.org/w/index.php?oldid=1385542614) |
| 2023   | tier6 | south            | Torquay United         | points | 64       | 53     | combined, overview | [1377526354](https://en.wikipedia.org/w/index.php?oldid=1377526354) |
| 2023   | tier5 | —                | Southend United        | points | 75       | 65     | combined, overview | [1377526354](https://en.wikipedia.org/w/index.php?oldid=1377526354) |
| 2024   | tier2 | —                | Sheffield United       | points | 92       | 90     | combined, overview | [1380192131](https://en.wikipedia.org/w/index.php?oldid=1380192131) |
| 2025   | tier2 | —                | West Bromwich Albion   | points | 53       | 51     | combined, overview | [1380365367](https://en.wikipedia.org/w/index.php?oldid=1380365367) |
| 2025   | tier2 | —                | Leicester City         | points | 52       | 46     | combined, overview | [1380365367](https://en.wikipedia.org/w/index.php?oldid=1380365367) |
| 2025   | tier2 | —                | Sheffield Wednesday    | points | 18       | 0      | combined, overview | [1380365367](https://en.wikipedia.org/w/index.php?oldid=1380365367) |
| 1990   | tier1 | —                | Arsenal                | points | 85       | 83     | promotion          | [1384533371](https://en.wikipedia.org/w/index.php?oldid=1384533371) |
| 1990   | tier1 | —                | Manchester United      | points | 60       | 59     | promotion          | [1384533371](https://en.wikipedia.org/w/index.php?oldid=1384533371) |

## Reviewed points adjustments

The corrected 1889–90 promotion table introduced one further observation beyond the original 185. Sunderland Albion earned 26 points from 12 wins and two draws and received two more when Birmingham St George’s declined an ordered replay. [Alliance revision 1338138164](https://en.wikipedia.org/w/index.php?oldid=1338138164)

Preston lost one point for fielding Dave Carrick before registration. The overview prints 31 points and the Football League table template documents the penalty. Scunthorpe received two points when Exeter failed to attend their scheduled match. [Overview revision](https://en.wikipedia.org/w/index.php?oldid=1340095631) · [Football League revision](https://en.wikipedia.org/w/index.php?oldid=1389309038)

| Season | Tier  | Division | Club              | Check  | Expected | Actual | Exports            | Source revision                                                     |
| ------ | ----- | -------- | ----------------- | ------ | -------- | ------ | ------------------ | ------------------------------------------------------------------- |
| 1889   | tier2 | —        | Sunderland Albion | points | 26       | 28     | promotion          | [1338138164](https://en.wikipedia.org/w/index.php?oldid=1338138164) |
| 1973   | tier2 | —        | Preston North End | points | 32       | 31     | combined, overview | [1340095631](https://en.wikipedia.org/w/index.php?oldid=1340095631) |
| 1973   | tier4 | —        | Scunthorpe United | points | 40       | 42     | combined, overview | [1340095631](https://en.wikipedia.org/w/index.php?oldid=1340095631) |
| 1973   | tier2 | —        | Preston North End | points | 32       | 31     | promotion          | [1389309038](https://en.wikipedia.org/w/index.php?oldid=1389309038) |

## Reviewed membership and tiebreak observations

The rows below retain the original observations and source revisions for passing verifier regressions. The six tiebreak comparisons reproduce discrepancies in the printed tables. In the abandoned 1939–40 Second Division the page specifies goal average. Plymouth's 4/3 and Millwall's 5/4 both exceed the preceding club's 6/5. The four level-six pages specify points, goal difference, then goals scored. Dagenham (+13 versus −5), Wokingham (−14 versus −23) and Crawley (+8 versus +7) lead on difference. Guiseley and Bishop Auckland both have +5, with Guiseley scoring 62 against Bishop Auckland's 60. Each exception requires both printed positions, names, points and goal totals on the corresponding source page.

The membership review found the following.

- Stoke and Darwen entered the Football League by election. Dagenham and Enfield entered the Alliance by acceptance. PR #164 aligned the election flags and promotion lists for Stoke and Darwen with the following season’s membership. [Table correction #164](https://github.com/dills122/footy-data-kit/pull/164)
- Lincoln City failed re-election. That decision did not place Lincoln in the newly formed Third Division. Boston United went from level four to Conference North at level six. The check verifies Boston's presence there.
- Canvey Island resigned to Isthmian Division One North. Grays Athletic also moved to that division. Salisbury City, Kettering Town and Hereford United went to the Southern Premier. Each destination was below the covered level six in the following season.
- Newport County and Darlington appear under the same printed names in the Conference immediately after relegation. Their identity keys change at those boundaries. Wimbledon appears as Milton Keynes Dons in the following season's League One. The verifier checks each specific destination identity.
- Fourteen rows explicitly record a reprieve and retain the v1 relegation flag. Each club appears at its original level the following season. This also covers clubs in parallel divisions through the verifier's level-wide membership index.

| Season | Tier  | Division         | Club               | Check                | Expected              | Actual                | Exports            | Source revision                                                     |
| ------ | ----- | ---------------- | ------------------ | -------------------- | --------------------- | --------------------- | ------------------ | ------------------------------------------------------------------- |
| 1890   | tier2 | —                | Stoke              | promoted-membership  | outside tier1         | present               | combined, overview | [1340095383](https://en.wikipedia.org/w/index.php?oldid=1340095383) |
| 1890   | tier2 | —                | Darwen             | promoted-membership  | outside tier1         | present               | combined, overview | [1340095383](https://en.wikipedia.org/w/index.php?oldid=1340095383) |
| 1919   | tier2 | —                | Lincoln City       | relegated-membership | in tier3              | absent                | combined, overview | [1340095458](https://en.wikipedia.org/w/index.php?oldid=1340095458) |
| 1980   | tier6 | isthmian-premier | Enfield            | promoted-membership  | outside tier5         | present               | combined, overview | [1344892718](https://en.wikipedia.org/w/index.php?oldid=1344892718) |
| 1980   | tier6 | isthmian-premier | Dagenham           | tiebreak-order       | above Hayes           | below Hayes           | combined, overview | [1344892718](https://en.wikipedia.org/w/index.php?oldid=1344892718) |
| 1980   | tier6 | isthmian-premier | Dagenham           | promoted-membership  | outside tier5         | present               | combined, overview | [1344892718](https://en.wikipedia.org/w/index.php?oldid=1344892718) |
| 1986   | tier6 | isthmian-premier | Wokingham Town     | tiebreak-order       | above Hayes           | below Hayes           | combined, overview | [1344892110](https://en.wikipedia.org/w/index.php?oldid=1344892110) |
| 1987   | tier4 | —                | Newport County     | relegated-membership | in tier5              | absent                | combined, overview | [1368673641](https://en.wikipedia.org/w/index.php?oldid=1368673641) |
| 1988   | tier6 | southern-premier | Crawley Town       | tiebreak-order       | above Wealdstone      | below Wealdstone      | combined, overview | [1344891931](https://en.wikipedia.org/w/index.php?oldid=1344891931) |
| 1992   | tier5 | —                | Welling United     | relegated-membership | in tier6              | absent                | combined, overview | [1377843768](https://en.wikipedia.org/w/index.php?oldid=1377843768) |
| 1993   | tier4 | —                | Northampton Town   | relegated-membership | in tier5              | absent                | combined, overview | [1376185571](https://en.wikipedia.org/w/index.php?oldid=1376185571) |
| 1993   | tier5 | —                | Merthyr Tydfil     | relegated-membership | in tier6              | absent                | combined, overview | [1377847941](https://en.wikipedia.org/w/index.php?oldid=1377847941) |
| 1994   | tier4 | —                | Exeter City        | relegated-membership | in tier5              | absent                | combined, overview | [1362971884](https://en.wikipedia.org/w/index.php?oldid=1362971884) |
| 1995   | tier4 | —                | Torquay United     | relegated-membership | in tier5              | absent                | combined, overview | [1373547307](https://en.wikipedia.org/w/index.php?oldid=1373547307) |
| 1995   | tier6 | northern-premier | Guiseley           | tiebreak-order       | above Bishop Auckland | below Bishop Auckland | combined, overview | [1344745879](https://en.wikipedia.org/w/index.php?oldid=1344745879) |
| 1995   | tier5 | —                | Dover Athletic     | relegated-membership | in tier6              | absent                | combined, overview | [1377847311](https://en.wikipedia.org/w/index.php?oldid=1377847311) |
| 2003   | tier2 | —                | Wimbledon          | relegated-membership | in tier3              | absent                | combined, overview | [1356278203](https://en.wikipedia.org/w/index.php?oldid=1356278203) |
| 2003   | tier5 | —                | Farnborough Town   | relegated-membership | in tier6              | absent                | combined, overview | [1376645691](https://en.wikipedia.org/w/index.php?oldid=1376645691) |
| 2003   | tier5 | —                | Leigh RMI          | relegated-membership | in tier6              | absent                | combined, overview | [1376645691](https://en.wikipedia.org/w/index.php?oldid=1376645691) |
| 2003   | tier5 | —                | Northwich Victoria | relegated-membership | in tier6              | absent                | combined, overview | [1376645691](https://en.wikipedia.org/w/index.php?oldid=1376645691) |
| 2005   | tier5 | —                | Canvey Island      | relegated-membership | in tier6              | absent                | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2005   | tier5 | —                | Altrincham         | relegated-membership | in tier6              | absent                | combined, overview | [1376646207](https://en.wikipedia.org/w/index.php?oldid=1376646207) |
| 2006   | tier4 | —                | Boston United      | relegated-membership | in tier5              | absent                | combined, overview | [1389080038](https://en.wikipedia.org/w/index.php?oldid=1389080038) |
| 2006   | tier5 | —                | Altrincham         | relegated-membership | in tier6              | absent                | combined, overview | [1376646326](https://en.wikipedia.org/w/index.php?oldid=1376646326) |
| 2009   | tier4 | —                | Darlington         | relegated-membership | in tier5              | absent                | combined, overview | [1384394885](https://en.wikipedia.org/w/index.php?oldid=1384394885) |
| 2009   | tier5 | —                | Salisbury City     | relegated-membership | in tier6              | absent                | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2009   | tier5 | —                | Grays Athletic     | relegated-membership | in tier6              | absent                | combined, overview | [1370727926](https://en.wikipedia.org/w/index.php?oldid=1370727926) |
| 2011   | tier5 | —                | Kettering Town     | relegated-membership | in tier6              | absent                | combined, overview | [1370728524](https://en.wikipedia.org/w/index.php?oldid=1370728524) |
| 2013   | tier5 | —                | Hereford United    | relegated-membership | in tier6              | absent                | combined, overview | [1379205666](https://en.wikipedia.org/w/index.php?oldid=1379205666) |
| 2019   | tier5 | —                | Maidenhead United  | relegated-membership | in tier6              | absent                | combined, overview | [1384763339](https://en.wikipedia.org/w/index.php?oldid=1384763339) |
| 2020   | tier5 | —                | King's Lynn Town   | relegated-membership | in tier6              | absent                | combined, overview | [1385711801](https://en.wikipedia.org/w/index.php?oldid=1385711801) |
| 2020   | tier5 | —                | Barnet             | relegated-membership | in tier6              | absent                | combined, overview | [1385711801](https://en.wikipedia.org/w/index.php?oldid=1385711801) |
| 1939   | tier2 | —                | Plymouth Argyle    | tiebreak-order       | above Leicester City  | below Leicester City  | promotion          | [1382812158](https://en.wikipedia.org/w/index.php?oldid=1382812158) |
| 1939   | tier2 | —                | Millwall           | tiebreak-order       | above Manchester City | below Manchester City | promotion          | [1382812158](https://en.wikipedia.org/w/index.php?oldid=1382812158) |
