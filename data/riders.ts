import type { Rider } from "@/lib/types";

/**
 * 2026 riders identified from championship documentation. Portraits are not yet
 * available: cards render typographically until `portrait` is set.
 */
const rider = (
  id: string,
  firstName: string,
  lastName: string,
  number: string | null,
  championshipId: string,
  sourceIds: string[],
  extra: Partial<Rider> = {},
): Rider => ({
  id,
  firstName,
  lastName,
  number,
  championshipId,
  season: 2026,
  role: "rider",
  nationality: null,
  portrait: null,
  bio: null,
  active: true,
  verification: "public-source",
  sourceIds,
  ...extra,
});

const aprilia = "aprilia-rs457-2026";
const suzuki = "suzuki-gsx8r-2026";
const apriliaSources = ["aprilia-rs457-trophy", "civ"];
const suzukiSources = ["suzuki-press"];

export const riders: Rider[] = [
  rider("andrea-benvenuti", "Andrea", "Benvenuti", "263", aprilia, apriliaSources),
  rider("nikolas-sgroi", "Nikolas", "Sgroi", "33", aprilia, apriliaSources),
  rider("riccardo-bianco", "Riccardo", "Bianco", "22", aprilia, apriliaSources),
  rider("marco-como", "Marco", "Como", "11", suzuki, suzukiSources),
  rider("lorenzo-mandrile", "Lorenzo", "Mandrile", "22", suzuki, suzukiSources),
  rider("sebastiano-zerbo", "Sebastiano", "Zerbo", "81", suzuki, suzukiSources),
  rider("nicola-agazzi", "Nicola", "Agazzi", "88", suzuki, suzukiSources),
  rider("andrea-zappa-wildcard", "Andrea", "Zappa", null, suzuki, suzukiSources, {
    role: "wildcard",
    teamMemberId: "andrea-zappa",
  }),
];
