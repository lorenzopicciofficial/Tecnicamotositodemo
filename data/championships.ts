import type { Championship } from "@/lib/types";

/**
 * Racing programs. Only programs with verified public information are active.
 * Riders are linked from data/riders.ts through `championshipId`.
 */
export const championships: Championship[] = [
  {
    id: "aprilia-rs457-2026",
    slug: "aprilia-rs-457-trophy",
    name: "Aprilia RS 457 Trophy",
    shortName: "RS 457 Trophy",
    season: 2026,
    bike: "Aprilia RS 457",
    description: "Single-make national trophy on the Aprilia RS 457.",
    image: {
      src: "/images/championships/aprilia-rs-457-trophy.svg",
      alt: "Placeholder: Aprilia RS 457 Trophy starting grid",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    logo: null,
    officialUrl: "https://trofeoapriliars457.com/",
    active: true,
    showOnHomepage: true,
    verification: "public-source",
    sourceIds: ["aprilia-rs457-trophy", "civ"],
  },
  {
    id: "suzuki-gsx8r-2026",
    slug: "suzuki-gsx-8r-cup",
    name: "Suzuki GSX-8R Cup",
    shortName: "GSX-8R Cup",
    season: 2026,
    bike: "Suzuki GSX-8R",
    description: "Single-make national cup on the Suzuki GSX-8R.",
    image: {
      src: "/images/championships/suzuki-gsx-8r-cup.svg",
      alt: "Placeholder: Suzuki GSX-8R Cup bike leaning into a corner",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    logo: null,
    officialUrl: null,
    active: true,
    showOnHomepage: true,
    verification: "public-source",
    sourceIds: ["suzuki-press", "suzuki-moto"],
  },

  // Other racing programs mentioned in past public material. Not presented as active
  // until the team confirms whether and how they should appear (e.g. history page).
  {
    id: "pirelli-cup",
    slug: "pirelli-cup",
    name: "Pirelli Cup",
    shortName: "Pirelli Cup",
    season: null,
    bike: null,
    description: "Past program referenced in public material. Details to be confirmed.",
    image: {
      src: "/images/championships/aprilia-rs-457-trophy.svg",
      alt: "Placeholder image",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    logo: null,
    officialUrl: null,
    active: false,
    showOnHomepage: false,
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
  {
    id: "irc-cup",
    slug: "irc-cup",
    name: "IRC Cup",
    shortName: "IRC Cup",
    season: null,
    bike: null,
    description: "Past program referenced in public material. Details to be confirmed.",
    image: {
      src: "/images/championships/suzuki-gsx-8r-cup.svg",
      alt: "Placeholder image",
      width: 1600,
      height: 1000,
      isPlaceholder: true,
    },
    logo: null,
    officialUrl: null,
    active: false,
    showOnHomepage: false,
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
];
