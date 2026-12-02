# Club history evidence for v1.3

The [curated history inputs](../data/club-history-evidence.json) group individual claims by the existing sidecar `clubId`. Each claim identifies the season by its **starting year**. An exact event date is included only when the citation supplies it. This research file can be read independently of the v1 generator.

- **Stoke City.** The 1907–08 Second Division table records Stoke’s resignation. Historical Football Kits also records the old club’s liquidation in 1908 and the purchase of its assets by a new company. Both inputs refer to the end of the season starting in 1907. Counting the resignation again would duplicate the existing table-derived event. The liquidation concerns the old club and supplies no terminal status for today’s Stoke City. [Historical Football Kits, Background](https://mobile.historicalkits.co.uk/Stoke_City/Stoke_City.htm)
- **Arsenal.** Woolwich Arsenal left the Manor Ground in Plumstead and played its first game at Highbury in September 1913. The entry documents a ground move within the existing Arsenal identity. [Arsenal, Highbury](https://www.arsenal.com/feature/highbury-aOvWp5K7lTf9)
- **Bury.** The league dates its withdrawal of Bury’s membership to 27 August 2019. This corroborates the sidecar’s expulsion event. The decision establishes league membership status only and leaves corporate dissolution and successor identity open. [EFL governance and Bury FC review](https://www.efl.com/news/2020/february/efl-statement-efl-governance-and-bury-fc-review/)

## Reviewing further inputs

Start with a source naming the club, the action and its timing. Match the identity used at the time to the sidecar ID and record what the source establishes for that particular entity. When a claim conflicts with a table note, date or identity, retain the observation and document the disagreement for review before adopting an override.

A season gap can prompt research. It supplies no event, event date, or reason for leaving a competition. Membership stints continue to come from observed rows. The v1.3 evidence file has no generator precedence and requires no rebuild. See the [layer 2 design](./club-metadata-layer-2.md) and [v1 audit](./v1-metadata-audit.md).
