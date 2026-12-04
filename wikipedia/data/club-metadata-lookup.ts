import type { ClubMetadata, ClubRelationship, ClubsMap } from '../models/output-file.ts';
import { normalizeTeamNameText } from './data-quality-config.js';

/** Index a v1 sidecar once for evidence, relationship and season-row lookups. */
export function buildClubMetadataLookup(clubs: ClubsMap) {
  const byId = new Map<string, ClubMetadata>();
  const byAlias = new Map<string, Set<ClubMetadata>>();
  for (const club of Object.values(clubs)) {
    if (club.clubId) byId.set(club.clubId, club);
    for (const alias of club.derived?.aliases ?? []) {
      const name = normalizeTeamNameText(alias);
      const owners = byAlias.get(name) ?? new Set<ClubMetadata>();
      owners.add(club);
      byAlias.set(name, owners);
    }
  }

  return {
    byId,
    findByAlias(alias: string, season?: number) {
      const name = normalizeTeamNameText(alias);
      const owners = [...(byAlias.get(name) ?? [])];
      if (season === undefined) return owners;
      return owners.filter((club) =>
        club.derived?.observedNames?.some(
          (entry) => entry.normalizedName === name && entry.seasonsSeen.includes(season)
        )
      );
    },
    resolveRelationship(edge: ClubRelationship) {
      const club = Object.hasOwn(clubs, edge.clubKey) ? clubs[edge.clubKey] : undefined;
      if (club) return { kind: 'internal' as const, club };
      return {
        kind: 'text' as const,
        text: edge.label ?? edge.clubKey,
        sourceRefs: edge.sourceRefs ?? [],
      };
    },
  };
}
