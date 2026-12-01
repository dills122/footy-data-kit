# Wikipedia Source Issues

Use this file for source defects found while researching or ingesting Wikipedia
pages. It is for upstream Wikipedia bugs or likely bad source data, not parser
bugs in this repository and not ordinary lower-tier manual-review backlog.

## Workflow

Statuses:

- `suspected` - seen during research, but not independently checked yet
- `confirmed` - verified against another reliable source or clear internal page
  contradiction
- `reported` - raised on the relevant Wikipedia talk page or with an editor
- `fixed-upstream` - corrected on Wikipedia
- `closed-local` - no upstream edit is needed, but the local handling is
  documented

For every entry, include:

- affected Wikipedia page URL
- affected season, competition, division, club, or table row
- observed problem
- evidence used to verify the problem
- local handling in this repository, if any
- next action

## Current Register

| ID            | Status       | Area                                             | Source page                                                                                                 | Problem                                                                                                                                                                                                                                                                               | Evidence                                                                                                                                                                                                                                                             | Local handling                                                                    | Next action                                                               |
| ------------- | ------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| WIKI-SRC-0001 | closed-local | Pre-2004 tier 6 source spike                     | 1979-80 through 2003-04 Northern Premier League, Southern Football League, and Isthmian League season pages | No confirmed upstream Wikipedia data defects found during the source-availability spike. The main ambiguity was structural: Southern Football League has separate Midland and Southern Divisions for 1979-80 through 1981-82 before the Premier Division target applies from 1982-83. | All 75 target pages were fetched and parsed; missing pages, missing target tables, and unexpected target division counts were all zero. See [pre-2004-tier6-source-spike.md](./pre-2004-tier6-source-spike.md).                                                      | Encoded as source-table selection rules instead of source corrections.            | Keep closed unless later row-level validation finds a conflicting source. |
| WIKI-SRC-0002 | confirmed    | 2025–26 National League, national play-off final | [2025–26 National League](https://en.wikipedia.org/wiki/2025%E2%80%9326_National_League#Final)              | The match date is shown as 10 May 2025, one year too early.                                                                                                                                                                                                                           | The same page places both semifinals on 3 May 2026; the [final article](https://en.wikipedia.org/wiki/2026_National_League_play-off_final) gives 10 May 2026 in its lead and infobox but repeats the incorrect year in its match details. Checked November 27, 2026. | No workaround: the standings and promotion flags do not depend on the match date. | Correct the year in both Wikipedia match-detail sections.                 |

## Audit Notes

The 1979–2025 tier 5 and level 6 audit passes identified one upstream date
error, recorded as WIKI-SRC-0002 above. The following notes explain how to
interpret the standings and which findings required local corrections.

- **1979–80 through 1989–90.** The Southern League ran Midland and Southern
  divisions for the first three seasons. In 1980–81 Enfield and Dagenham joined
  the Alliance by acceptance. The revision-backed audit led to two corrections. Staines Town's 1983–84 demotion now appears in the row and relegation lists. Croydon's 1984–85 total is 54 after a three-point deduction. Tooting & Mitcham United (1983–84), Witney Town (1984–85) and Fareham Town (1985–86) retain both flags and list membership under the published reprieve contract. [Audit revisions](https://github.com/dills122/footy-data-kit/pull/92) · [Disposition and source links](https://github.com/dills122/footy-data-kit/pull/97)
- **1990–91 through 2003–04.** The audit matched all 1,242 rows on order, match records, goals and points. Four explicit promotion denials now clear the row flags and promotion lists for Kidderminster Harriers (1993–94), Macclesfield Town and Enfield (1994–95), and Stevenage Borough (1995–96). In the 2003–04 restructure, 41 feeder clubs entered Conference North/South at the same level. Crawley Town and Canvey Island went up to Conference National. Hendon declined its place. [Audit](https://github.com/dills122/footy-data-kit/pull/95) · [Denials](https://github.com/dills122/footy-data-kit/pull/97) · [Restructure evidence](https://github.com/dills122/footy-data-kit/pull/76)
- **2005–06 through 2024–25.** Live table comparisons reached 2016–17 before
  Wikipedia rate-limited requests. Later checks used saved standings and the
  following season's membership. In 2019–20 King's Lynn Town led York City on
  points per game despite having fewer points. In 2020–21 North and South
  recorded partial seasons with no movement, Dover's results were expunged,
  and Macclesfield's row records expulsion and closure. Seven clubs with both
  relegation and reprieve flags retained their places: Maidenhead, Blyth,
  Bradford (Park Avenue), Braintree and Hungerford in 2019–20, and King's Lynn
  and Barnet in 2020–21. [Modern audit](https://github.com/dills122/footy-data-kit/pull/91)
- **Competition boundaries.** The 1986–88 checks confirm automatic movement between the Football Conference and Fourth Division, including Lincoln City moving down and back up. In 2014–15 Salisbury City’s expulsion left Conference South with 21 clubs playing 40 matches each. The renamed National League South returned to 22 clubs and 42 matches in 2015–16. [Conference boundary](https://github.com/dills122/footy-data-kit/pull/81) · [Rebrand and schedule](https://github.com/dills122/footy-data-kit/pull/78)
- **Other structural cases.** Saved tier 1–4 fixtures cover wartime suspensions,
  fourth-tier tables containing folded clubs with zero games, reprieves and
  the 2019–20 points-per-game ordering. These are expected season-specific
  features. [Boundary fixtures](https://github.com/dills122/footy-data-kit/pull/90)

The full refresh reproduced all six corrected rows. Source spot-checks confirmed the 1912–13 Hull City and Leicester Fosse goal totals, 1921–22 Third Division South goal averages and Wigan Athletic's 39 points in 2022–23. Points-only notes originated in the local parser. The refresh removed them from 85 rows. [Refresh evidence and season-by-season changes](https://github.com/dills122/footy-data-kit/pull/101)

Interrupted legacy promotion builds can retain provisional movement lists. A completed build through 1901 reconciled all 26 ordered lists for 1888–1900 against adjacent top-flight tables, including Liverpool's 1894–95 relegation. Saved fixtures also check lateral transfers, expulsions, renames and the 1957–58 regional cutoffs against the following season. [Build diagnosis](https://github.com/dills122/footy-data-kit/pull/102) · [Placement fixtures](https://github.com/dills122/footy-data-kit/pull/98)

## Entry Template

```markdown
| WIKI-SRC-0003 | suspected | <area> | <url> | <observed problem> | <verification source or check> | <local parser/config/output handling> | <next action> |
```
