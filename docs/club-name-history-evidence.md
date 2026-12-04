# Cited club name periods

The seed generator reads [club-name-history-evidence.json](../data/club-name-history-evidence.json) by stable `clubId`. Each entry describes a playing name and the source for its season bounds. The generated `history.nameHistory` retains each citation and its URL in the period’s `notes`, which the v1 schema supports. The structured references remain available in the input file.

Season numbers use the starting year of the campaign. Bounds are inclusive. A mid-season change can place two names in the same season, as in Swansea’s February 1970 rename. An omitted bound means that this curation supplies no date for that boundary. An empty history means that no cited period has been included for that identity. [Swansea City record](https://fchd.info/SWANSEAC.HTM)

Observed aliases can identify candidates for research. Add a period only when a source identifies the club, the name change and its timing. A spelling variant, a gap in the tables or the first appearance of a name supplies no rename date.

## Identity decisions

- Wimbledon’s last season under that name and Milton Keynes Dons’ first season are recorded on their respective sidecar IDs. AFC Wimbledon has its own identity. [Wimbledon record](https://fchd.info/WIMBLEDO.HTM) · [Sidecar lineage evidence](../data/club-metadata.json)
- West Ham records Thames Ironworks winding up and a new company taking its place. Halifax Town folded in 2008. Leeds City dissolved before Leeds United was founded. Their successor names are excluded from the predecessor’s name history. [West Ham’s account](https://www.whufc.com/en/the-club/history/club-history/1900s) · [Halifax Town record](https://fchd.info/HALIFAXT.HTM) · [Leeds City history](https://en.wikipedia.org/wiki/Leeds_City_F.C.)
- Burton Swifts and Burton Wanderers merged to form Burton United. The merger supplies no rename for either constituent club or Burton Albion. [Burton United record](https://fchd.info/BURTONU.HTM)
