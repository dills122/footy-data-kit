# Proposed v2.0 consumer migration

**Draft for contract review.** v1.3.0 is the released baseline. All v2 fields, values and migration rules below are proposals. The fixture envelopes select real rows, whole movement lists, competition metadata or club history for comparison. Only the contents of those projections illustrate payload fields. [Before/after fixtures](../wikipedia/__tests__/fixtures/v2-contract/) · [Maintainer decision list](./v2-decisions.md) · [Release plan](./next-release-plan.md#contract-decisions-before-implementation)

## Proposed club joins

Require a nonempty persistent `clubId` on every standings row, including rows in `divisions[].table`. Index the same tag’s sidecar by each record’s `clubId` and require exactly one match. Render the row’s `team`. The 1950 North and 1967 Fourth Division rows say “Hartlepools United”, while the 1968 Third Division row says “Hartlepool”. All three join to `hartlepool-united`.

A pinned v1 reader continues to resolve aliases. A v2 importer encountering zero or multiple matches should report the season, division and label for review. **Open question.** Who adjudicates ambiguous names, successor clubs and corrections to a published ID?

## Proposed competition joins

Require `metadata.canonicalLeagueId` on each single competition, including each child of a parallel tier. Iterate the parent’s divisions and group on the child ID. The South competition keeps `national-league-south` across the 2014–15 Conference South and 2015–16 National League South titles. North keeps its own ID. Preserve the source `leagueId`, title, level, division key and parallel group.

A v1 reader can still display its season-specific metadata. For cross-season aggregation, keep any v1 crosswalk versioned with that release. The v2 parent represents a collection. Reserve optional `leagueGroup` for documented families. **Open question.** Which authority assigns IDs across splits and mergers, and which families warrant a group?

## Proposed movement rules

Replace the four outgoing movement flags with an array of normalized `sourceMarkers` and a nullable final `outcomeStatus`. A marker records the meaning of a source symbol or table note. Keep `notes` for its wording. An empty array means no recorded marker. A null outcome means no final determination is recorded. Keep `isExpansionTeam` as an arrival attribute.

| v1 input                                      | Proposed reader behavior                                                                                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `wasPromoted`, `wasRelegated`                 | Read promotion and relegation indications from the source. Resolve the final destination separately. Only final `promoted` and `relegated` rows enter the respective lists, in table order, under their historical team names. |
| `wasReprieved` with or without `wasRelegated` | Preserve recorded indications. A final `reprieved` stays out of both lists.                                                                                                                                                    |
| `wasReElected`                                | Preserve a documented re-election marker. A final re-election retains membership and enters neither list.                                                                                                                      |
| False flags or a null v1 status               | Consult the note and audited destination. Record an explicit denial or same-level placement when supported. Leave unresolved outcomes null.                                                                                    |

For 2019–20 Maidenhead, display the down marker and reprieve, then omit Maidenhead from final relegations. In 1993–94 Kidderminster’s “No promotion” yields a denial despite first place. In 2003–04 Droylsden’s “Promotion” and Weymouth’s “Qualified” led to level-six placements. Crawley’s move to Conference National counts as promotion. The fixture lists cover each entire selected competition. [Lower-tier evidence](./lower-tier-coverage-analysis.md) · [Reprieve audit](./source-audit-v1.3.md)

Pinned v1 downloads preserve their flags and lists, including Maidenhead’s paired flags. Select the reader by release version. **Open questions.** Which vocabulary covers every administrative outcome? How should conflicting marker and destination evidence be presented pending review?

## Proposed curated history

Add event provenance to the club sidecar. Keep observed membership intervals and absence explanations. Merge corroborating evidence for the same club, event and season into one event with both references. Append distinct cited events with their subject when identity continuity matters. The Stoke fixture retains the 1907–08 table resignation and adds the old club’s 1908 liquidation. Its season key is the starting year, 1907. Stoke City’s current status stays active. [History evidence](./club-history-evidence-v1.3.md)

Use observed intervals to answer membership questions and cited events to describe historical claims. A coverage gap supplies no event. Surface contradictory accounts for review and preserve an unknown explanation until evidence resolves it. A pinned v1 reader continues to use v1 lifecycle precedence. **Open questions.** How should conflicting claims be serialized, and which identifiers distinguish a legal entity from a continuing sporting identity?

## Proposed rollout

Pin both season and sidecar assets to one release. Select a version-specific reader before joining them. Review these examples before accepting schema changes or publishing a v2 tag. True level-seven coverage is deferred.
