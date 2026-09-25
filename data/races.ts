import type { Race } from "@/lib/types";

/**
 * MOCK DATA — not the team's real calendar.
 * Circuits, dates and rounds are fictitious; results are intentionally left
 * without positions (null → "TBC") to avoid inventing outcomes.
 * "Latest" and "next" race are derived from `status`, not from today's date,
 * so the demo renders the same regardless of when it is presented.
 */
const weekendImage = {
  src: "/images/racing/race-weekend.svg",
  alt: "Placeholder: starting grid at a race circuit",
  width: 2400,
  height: 1350,
  isPlaceholder: true,
};

export const races: Race[] = [
  {
    id: "race-01",
    championshipId: "championship-a",
    round: null,
    name: "Race Weekend A",
    circuit: { name: "Circuit Name A", city: null, country: null },
    startDate: "2026-09-11",
    endDate: "2026-09-13",
    status: "completed",
    results: [
      { riderId: "rider-one", session: "Race 1", position: null, status: "classified", points: null },
      { riderId: "rider-two", session: "Race 1", position: null, status: "classified", points: null },
      { riderId: "rider-one", session: "Race 2", position: null, status: "classified", points: null },
      { riderId: "rider-two", session: "Race 2", position: null, status: "classified", points: null },
    ],
    image: weekendImage,
    isPlaceholder: true,
  },
  {
    id: "race-02",
    championshipId: "championship-a",
    round: null,
    name: "Race Weekend B",
    circuit: { name: "Circuit Name B", city: null, country: null },
    startDate: "2026-10-09",
    endDate: "2026-10-11",
    status: "upcoming",
    results: [],
    image: weekendImage,
    isPlaceholder: true,
  },
  {
    id: "race-03",
    championshipId: "championship-b",
    round: null,
    name: "Race Weekend C",
    circuit: { name: "Circuit Name C", city: null, country: null },
    startDate: "2026-10-23",
    endDate: "2026-10-25",
    status: "upcoming",
    results: [],
    image: weekendImage,
    isPlaceholder: true,
  },
  {
    id: "race-04",
    championshipId: "championship-a",
    round: null,
    name: "Race Weekend D",
    circuit: { name: "Circuit Name D", city: null, country: null },
    startDate: "2026-11-06",
    endDate: "2026-11-08",
    status: "upcoming",
    results: [],
    image: weekendImage,
    isPlaceholder: true,
  },
];
