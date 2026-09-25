import type { ImageAsset, RaceEvent } from "@/lib/types";

/**
 * 2026 race events. TIME-SENSITIVE: update `status` and `results` after each round.
 * - The next round is the earliest "upcoming" event with a date (see lib/content.ts).
 * - Highlights are the events with a `highlightOrder`.
 * Aprilia rounds are numbered in the order of the published calendar; dates of the
 * completed rounds were not collected and render as TBC.
 */
const trackImage: ImageAsset = {
  src: "/images/racing/next-round.svg",
  alt: "Placeholder: race track at sunset",
  width: 2400,
  height: 1350,
  isPlaceholder: true,
};

const wetRaceImage: ImageAsset = {
  src: "/images/racing/race-highlight.svg",
  alt: "Placeholder: motorcycle at speed in the rain",
  width: 2400,
  height: 1350,
  isPlaceholder: true,
};

const ITALY = "IT";

const apriliaRound = (round: number, circuitName: string, overrides: Partial<RaceEvent> = {}): RaceEvent => ({
  id: `aprilia-2026-r${round}`,
  championshipId: "aprilia-rs457-2026",
  season: 2026,
  round,
  circuit: { name: circuitName, city: null, country: ITALY },
  startDate: null,
  endDate: null,
  status: "completed",
  label: null,
  conditions: null,
  results: [],
  highlightOrder: null,
  image: trackImage,
  verification: "public-source",
  sourceIds: ["aprilia-rs457-trophy"],
  ...overrides,
});

export const races: RaceEvent[] = [
  apriliaRound(1, "Vallelunga", {
    results: [
      { riderId: "andrea-benvenuti", session: null, position: 2, outcome: "classified", points: null },
      { riderId: "nikolas-sgroi", session: null, position: 15, outcome: "classified", points: null },
      { riderId: "riccardo-bianco", session: null, position: null, outcome: "dns", points: null },
    ],
    highlightOrder: 2,
    sourceIds: ["aprilia-rs457-trophy", "civ"],
  }),
  apriliaRound(2, "Mugello"),
  apriliaRound(3, "Cremona"),
  apriliaRound(4, "Mugello"),
  apriliaRound(5, "Misano", {
    startDate: "2026-10-04",
    endDate: "2026-10-04",
    status: "upcoming",
    label: "Final round",
  }),
  {
    id: "suzuki-2026-misano",
    championshipId: "suzuki-gsx8r-2026",
    season: 2026,
    round: null,
    circuit: { name: "Misano", city: null, country: ITALY },
    startDate: null,
    endDate: null,
    status: "completed",
    label: null,
    conditions: "Wet race",
    results: [
      { riderId: "marco-como", session: null, position: 1, outcome: "classified", points: null },
      { riderId: "andrea-zappa-wildcard", session: null, position: 2, outcome: "classified", points: null },
    ],
    highlightOrder: 1,
    image: wetRaceImage,
    verification: "public-source",
    sourceIds: ["suzuki-press"],
  },
];
