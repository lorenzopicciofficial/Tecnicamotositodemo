import type { Championship } from "@/lib/types";

/**
 * DEMO DATA — championships and categories are unknown and must be confirmed.
 * The section supports any number of entries (1..n).
 */
export const championships: Championship[] = [
  {
    id: "championship-a",
    slug: "championship-a",
    name: "Championship A",
    category: null,
    season: null,
    description:
      "Placeholder description: format of the championship, level of competition and the team's role in the series.",
    image: {
      src: "/images/racing/championship-a.svg",
      alt: "Placeholder: starting grid of a motorcycle race",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    riderIds: ["rider-one", "rider-two"],
    isPlaceholder: true,
  },
  {
    id: "championship-b",
    slug: "championship-b",
    name: "Championship B",
    category: null,
    season: null,
    description:
      "Placeholder description: a second series or category, with its own riders, calendar and objectives.",
    image: {
      src: "/images/racing/championship-b.svg",
      alt: "Placeholder: motion blur of a motorcycle at full speed",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    riderIds: ["rider-three"],
    isPlaceholder: true,
  },
  {
    id: "championship-c",
    slug: "championship-c",
    name: "Championship C",
    category: null,
    season: null,
    description:
      "Placeholder description: an additional programme, such as a junior category or endurance event.",
    image: {
      src: "/images/racing/championship-c.svg",
      alt: "Placeholder: race track corner with red and white kerbs",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    riderIds: [],
    isPlaceholder: true,
  },
];
