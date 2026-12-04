# Club metadata field audit

Snapshot after v1.4.0, commit `ed9d9dc`. Counts below describe the checked-in export, including its final asset pass. They measure what a consumer can retrieve. A citation count requires an HTTP(S) source URL on the individual claim. It does not measure whether the cited page independently establishes the claim. [Export][export] · [Schema][schema] · [V1 contract][contract]

## Findings in consumer-impact order

1. **Joining clubs by name or by the wrong key can return the wrong history.** All 375 IDs are distinct, but 273 map keys differ from their record’s slug, despite the v1 contract describing the map as keyed by clubId. Relationships use map keys, while all 11 evidence keys resolve by slug. Of 78 directed relationships, 10 have no target record (list below). Build a slug index from record values, and resolve `relationship.clubKey` against the original map. Render unresolved targets as text. Document the two namespaces and review external targets before offering links. [Export][export] · [Schema][schema] · [V1 contract][contract] · [Evidence][evidence]
2. **Current status can refer to a successor or to uncertain coverage.** Counts are 290 active, 60 defunct, 18 merged, six historical and one relocated. All 60 defunct and all 18 merged records have at least one dissolved, folded, liquidated or merged event. So do 20 active records. None of those 20 ends its published event list with one of those four types. Atherstone’s active status explicitly concerns a reformed club. There are 46 reasons literally labelled `possibly-missing-from-current-data` despite the empty review queue. The contract documents `below-tracked-coverage`, but there are zero occurrences of that reason and 71 of `not-in-tracked-leagues`. Surface reason and date alongside status, and review uncertain cases against dated sources. Keep unknowns open. [Export][export] · [Atherstone source](https://en.wikipedia.org/wiki/Atherstone_Town_F.C.) · [Identity rules][identity rules] · [Review queue][review queue] · [V1 contract][contract]
3. **A preferred image is often unavailable, and a placeholder may look official to a client.** Only 18 bundles are usable. Another 17 prefer a generated placeholder, 339 are restricted, and Hounslow has no candidates. All 17 placeholders report their source and status, but only nine set the explicit boolean. All 385 candidates report an HTTP pass, including 350 restricted candidates. Consumers should select by bundle and candidate status, handle a null preference, and treat generated-placeholder source or placeholder status as sufficient to label a fallback. Backfill the eight flags through the asset pipeline. [Export][export] · [Asset generator][asset generator]
4. **Name history and event searches undercount what is known.** Every curated name-history array is empty even though there are 425 observed name entries, 730 observed periods and 47 renamed events. The separate name-history work owns this gap. Cite dated name periods before publishing them. Event type searches also split on `not-re-elected` (18) and `notReElected` (2), or `resigned-from-league` (7) and `resigned` (11). Review meanings and publish a vocabulary crosswalk before grouping results. [Export][export] · [Seed][seed] · [Identity rules][identity rules] · [Layer 2 design][layer 2 design]
5. **Citation coverage depends on what is being counted.** Direct event and relationship coverage is complete. Observations rely on the input dataset and build provenance. The export header lists two absolute build-machine paths. Document portable input locations and retain the source season, tier or pause metadata when exposing observations. The 14 separately curated evidence claims are outside the seed merge. The v1.4 notes distinguish relocation permission from the move itself and document the 1991–92 season boundary for Aldershot Town and Rushden Town. Preserve those distinctions when reconciling evidence. [Export][export] · [Evidence][evidence] · [Season data][season data] · [V1.3 notes][v1.3 notes] · [V1.4 notes][v1.4 notes]

### Lookup details

Eight exact aliases each have two owners. The published normalized names yield the same eight collisions. The season lists for each shared spelling have no cross-owner overlap in this snapshot. Index aliases to multiple IDs and use the observed season when available. Test uniqueness within each record only. [Export][export] · [Identity rules][identity rules]

| Shared spelling    | Record IDs                                  |
| ------------------ | ------------------------------------------- |
| Accrington Stanley | accrington-stanley, accrington-stanley-1891 |
| Chester            | chester, chester-city                       |
| Darlington         | darlington, darlington-1883                 |
| Gateshead          | gateshead, gateshead-1899                   |
| Hastings United    | hastings-united, hastings-united-1948       |
| Maidstone United   | maidstone-united, maidstone-united-1897     |
| Newport County     | newport-county, newport-county-1912         |
| South Shields      | gateshead-1899, south-shields               |

The following directed edges carry a source URL but cannot resolve inside this export. The generator emits an edge when its originating identity is observed, even when the other endpoint is outside the map. A missing target establishes only a navigation limitation. [Export][export] · [Seed][seed]

| Source clubId        | Unresolved clubKey       |
| -------------------- | ------------------------ |
| bangor-city          | bangor city 1876         |
| bromsgrove-rovers    | bromsgrove sporting      |
| east-thurrock-united | east thurrock community  |
| eastwood-town        | eastwood cfc             |
| fisher-athletic      | fisher                   |
| hinckley-united      | hinckley afc             |
| ilkeston-town        | ilkeston fc              |
| ilkeston-town        | ilkeston town 2017       |
| runcorn-fc-halton    | runcorn linnets          |
| rushden-and-diamonds | afc rushden and diamonds |

## Claim-level citation coverage

Count one status per club, one item per history array or directed edge, and one claim per separate evidence entry. Record-wide identity sources do not substitute for a claim URL. Every populated status reason has a URL. All 157 uncited statuses are active with an open tracking end. No evidence key is orphaned. [Export][export] · [Evidence][evidence] · [Seed][seed]

| Claim or observation   | Items | Without direct URL | Interpretation                                                                |
| ---------------------- | ----: | -----------------: | ----------------------------------------------------------------------------- |
| Current status         |   375 |                157 | Latest-season observations                                                    |
| Lifecycle event        |   324 |                  0 | 264 labelled events and 60 table-note descriptions                            |
| Relationship           |    78 |                  0 | Counts directed links                                                         |
| Absence explanation    |   186 |                126 | All 126 are season-metadata pauses. All 60 table-note explanations are cited. |
| Membership stint       |   689 |                689 | All observed, traced through the season dataset                               |
| Name period in history |     0 |                  0 | No published claims to assess                                                 |
| Separate evidence      |    14 |                  0 | 11 club IDs                                                                   |
| Crest candidate source |   385 |                  0 | Source URL, separate from licensing and historical evidence                   |

## Field fill rates

Each row gives the number and percentage of the **375 clubs** with a populated field (at least one populated child for repeated paths). False and zero count as filled. Missing, null, empty lists and empty strings do not. Fields grouped on one row each have the stated rate. The last column counts populated field occurrences across all parent items, counting an array as one field per parent. Sources for every table entry are the [published export][export] and [schema definitions][schema].

**Identity and status.** IDs and display names are generated from resolved table identities with configured name preferences. Status bounds and gap flags are generated. Current status, reasons, labels and refs combine observed defaults with curated overrides. All 164 null tracking ends denote the latest observed season. All flags are false. The schema's optional top-level legacy history, dates, notes and URL fields are unused. The Wikipedia suggestion tool proposes evidence for review separately. [Seed][seed] · [Identity rules][identity rules] · [Suggestions][suggestions] · [Export][export]

**History.** Name periods are reserved for researched facts. Events combine configured history with classified row notes. Exact dates, name endpoints, notes and interval endpoints are optional. Stints carry an observed basis and tiers, with 164 open ends and no per-stint notes or citations by design. Expanding all stints to seasons (open end = 2025) agrees with all 375 observed lists, status bounds and stint tier sets. Of 314 gaps, 186 receive explanations and 128 have no published explanation. Stints describe observations only. A missing season alone must never produce an event. [Seed][seed] · [Season data][season data] · [Export][export] · [V1 contract][contract]

**Derived.** Season counts, tiers, aliases, observed names, periods and gaps are generated from rows. Identity sources aggregate configured references. Relationships project curated rules, so sparse sources or links signify only that no applicable entry was emitted. Optional season, label and source notes depend on the rule. Absence of a gap means consecutive observed coverage. [Seed][seed] · [Identity rules][identity rules] · [Export][export]

**Assets.** The final pass assembles and ranks discovered, curated and generated crest candidates. License and verification fields describe each candidate, with optional page, media, rights, attribution, review and color details. Treat absent values as unknown or inapplicable. Restricted and placeholder values remain populated for fill-rate purposes. [Asset generator][asset generator] · [Export][export]

### Record and legacy

| Parent            | Fields                                                                         | Clubs |   Rate | Occurrences each |
| ----------------- | ------------------------------------------------------------------------------ | ----: | -----: | ---------------: |
| `(record)`        | `clubId`, `canonicalName`, `status`, `history`, `derived`, `assets`            |   375 | 100.0% |              375 |
| `(record)`        | `founded`, `dissolved`, `nameHistory`, `financialEvents`, `notes`, `sourceUrl` |     0 |   0.0% |                0 |
| `nameHistory`     | `name`, `startSeason`, `endSeason`, `notes`                                    |     0 |   0.0% |                0 |
| `financialEvents` | `type`, `startSeason`, `endSeason`, `seasonsMissed`, `notes`                   |     0 |   0.0% |                0 |

### Status

| Parent              | Fields                                               | Clubs |   Rate | Occurrences each |
| ------------------- | ---------------------------------------------------- | ----: | -----: | ---------------: |
| `status`            | `current`, `trackedFromSeason`, `hasUnexplainedGaps` |   375 | 100.0% |              375 |
| `status`            | `trackedToSeason`                                    |   211 |  56.3% |              211 |
| `status`            | `reason`, `reasonLabel`, `sourceRefs`                |   218 |  58.1% |              218 |
| `status.sourceRefs` | `type`, `sourceUrl`, `notes`                         |   218 |  58.1% |              222 |

### History

| Parent                                   | Fields                                                  | Clubs |   Rate | Occurrences each |
| ---------------------------------------- | ------------------------------------------------------- | ----: | -----: | ---------------: |
| `history`                                | `nameHistory`                                           |     0 |   0.0% |                0 |
| `history.nameHistory`                    | `name`, `startSeason`, `endSeason`, `notes`             |     0 |   0.0% |                0 |
| `history`                                | `lifecycleEvents`                                       |   164 |  43.7% |              164 |
| `history.lifecycleEvents`                | `type`, `season`, `sourceRefs`                          |   164 |  43.7% |              324 |
| `history.lifecycleEvents`                | `date`                                                  |    36 |   9.6% |               42 |
| `history.lifecycleEvents`                | `fromSeason`, `toSeason`, `fromName`, `toName`, `notes` |     0 |   0.0% |                0 |
| `history.lifecycleEvents`                | `label`                                                 |   124 |  33.1% |              264 |
| `history.lifecycleEvents`                | `description`                                           |    51 |  13.6% |               60 |
| `history.lifecycleEvents.sourceRefs`     | `type`, `sourceUrl`, `notes`                            |   164 |  43.7% |              336 |
| `history`                                | `trackedMembership`                                     |   375 | 100.0% |              375 |
| `history.trackedMembership`              | `fromSeason`, `tiers`, `basis`                          |   375 | 100.0% |              689 |
| `history.trackedMembership`              | `toSeason`                                              |   333 |  88.8% |              525 |
| `history.trackedMembership`              | `notes`, `sourceRefs`                                   |     0 |   0.0% |                0 |
| `history.trackedMembership.sourceRefs`   | `type`, `sourceUrl`, `notes`                            |     0 |   0.0% |                0 |
| `history`                                | `absenceExplanations`                                   |   125 |  33.3% |              125 |
| `history.absenceExplanations`            | `fromSeason`, `toSeason`, `reason`, `basis`             |   125 |  33.3% |              186 |
| `history.absenceExplanations`            | `linkedEventType`, `notes`, `sourceRefs`                |    51 |  13.6% |               60 |
| `history.absenceExplanations.sourceRefs` | `type`, `sourceUrl`, `notes`                            |    51 |  13.6% |               60 |

### Derived

| Parent                             | Fields                                                                                                                                                          | Clubs |   Rate | Occurrences each |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----: | -----: | ---------------: |
| `derived`                          | `source`, `aliases`, `observedNames`, `observedNamePeriods`, `firstSeenSeason`, `lastSeenSeason`, `seasonsSeen`, `totalSeasonsSeen`, `tiersSeen`, `tierSeasons` |   375 | 100.0% |              375 |
| `derived`                          | `identitySources`                                                                                                                                               |   243 |  64.8% |              243 |
| `derived.identitySources`          | `type`, `sourceUrl`                                                                                                                                             |   243 |  64.8% |              273 |
| `derived.identitySources`          | `notes`                                                                                                                                                         |   232 |  61.9% |              261 |
| `derived`                          | `relationships`                                                                                                                                                 |    69 |  18.4% |               69 |
| `derived.relationships`            | `clubKey`, `relationship`, `direction`, `sourceRefs`                                                                                                            |    69 |  18.4% |               78 |
| `derived.relationships`            | `season`                                                                                                                                                        |    61 |  16.3% |               70 |
| `derived.relationships`            | `label`                                                                                                                                                         |    67 |  17.9% |               76 |
| `derived.relationships.sourceRefs` | `type`, `sourceUrl`                                                                                                                                             |    69 |  18.4% |               98 |
| `derived.relationships.sourceRefs` | `notes`                                                                                                                                                         |    67 |  17.9% |               96 |
| `derived.relationships`            | `notes`                                                                                                                                                         |     0 |   0.0% |                0 |
| `derived.observedNames`            | `rawName`, `normalizedName`, `firstSeenSeason`, `lastSeenSeason`, `seasonsSeen`, `tiersSeen`                                                                    |   375 | 100.0% |              425 |
| `derived.observedNamePeriods`      | `name`, `startSeason`, `endSeason`                                                                                                                              |   375 | 100.0% |              730 |
| `derived.tierSeasons`              | `tierKey`, `seasons`                                                                                                                                            |   375 | 100.0% |              775 |
| `derived`                          | `coverageGaps`                                                                                                                                                  |   197 |  52.5% |              197 |
| `derived.coverageGaps`             | `startSeason`, `endSeason`, `length`                                                                                                                            |   197 |  52.5% |              314 |

### Assets

| Parent                                 | Fields                                                                                                             | Clubs |   Rate | Occurrences each |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----: | -----: | ---------------: |
| `assets`                               | `crest`                                                                                                            |   375 | 100.0% |              375 |
| `assets.crest`                         | `preferred`                                                                                                        |    35 |   9.3% |               35 |
| `assets.crest`                         | `status`                                                                                                           |   375 | 100.0% |              375 |
| `assets.crest`                         | `candidates`                                                                                                       |   374 |  99.7% |              374 |
| `assets.crest.candidates`              | `assetId`, `kind`, `status`, `priority`, `source`, `sourceUrl`, `imageUrl`, `fileTitle`, `license`, `verification` |   374 |  99.7% |              385 |
| `assets.crest.candidates`              | `pageUrl`                                                                                                          |   357 |  95.2% |              368 |
| `assets.crest.candidates`              | `mimeType`                                                                                                         |   358 |  95.5% |              365 |
| `assets.crest.candidates`              | `width`, `height`                                                                                                  |   361 |  96.3% |              368 |
| `assets.crest.candidates.license`      | `shortName`, `usageTerms`, `copyrighted`                                                                           |   374 |  99.7% |              385 |
| `assets.crest.candidates.license`      | `licenseUrl`                                                                                                       |   359 |  95.7% |              369 |
| `assets.crest.candidates.license`      | `attribution`                                                                                                      |    34 |   9.1% |               38 |
| `assets.crest.candidates.license`      | `credit`                                                                                                           |   336 |  89.6% |              343 |
| `assets.crest.candidates.license`      | `artist`                                                                                                           |    18 |   4.8% |               18 |
| `assets.crest.candidates`              | `colors`                                                                                                           |    14 |   3.7% |               16 |
| `assets.crest.candidates.colors`       | `role`, `hex`                                                                                                      |    14 |   3.7% |               37 |
| `assets.crest.candidates`              | `placeholder`                                                                                                      |     9 |   2.4% |                9 |
| `assets.crest.candidates.verification` | `identityMatch`, `licenseCheck`, `httpCheck`, `needsManualReview`                                                  |   374 |  99.7% |              385 |
| `assets.crest.candidates.verification` | `reviewReasons`                                                                                                    |   341 |  90.9% |              350 |
| `assets.crest.candidates.verification` | `checkedAt`                                                                                                        |   353 |  94.1% |              364 |
| `assets.crest.candidates`              | `notes`                                                                                                            |    45 |  12.0% |               49 |

The dataset envelope is measured once. Both `clubs` and `metadata` are present. All six schema-defined build fields are filled: `schemaVersion`, `generator`, `generatedAt`, `gitSha`, `sourceFiles` and `buildOptions`. Within the open options map, input, limit, cache, refreshAssets, requestDelayMs and inputGenerator are filled; clubLimit and clubKeys are null (unfiltered build). [Export][export] · [Schema][schema]

[export]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/data/club-metadata.json
[schema]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/schemas/club-metadata.schema.json
[contract]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/docs/v1-metadata-audit.md
[seed]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/wikipedia/data/generate-club-metadata-seed.ts
[identity rules]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/wikipedia/data/club-identity-config.ts
[season data]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/data-output/all-seasons.json
[evidence]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/data/club-history-evidence.json
[v1.4 notes]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/docs/club-history-evidence-v1.4.md
[v1.3 notes]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/docs/club-history-evidence-v1.3.md
[layer 2 design]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/docs/club-metadata-layer-2.md
[asset generator]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/wikipedia/data/assets/club-assets.ts
[suggestions]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/wikipedia/data/suggest-club-status-reasons.ts
[review queue]: https://github.com/dills122/footy-data-kit/blob/ed9d9dc7bc7d243f2ae9ea859b0627d8c18a9af3/data/club-metadata-review.json
