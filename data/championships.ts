import { TEAM_PHOTO_CREDIT } from "@/data/sources";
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
    // Archive photo of an Aprilia in the team garage, not necessarily an RS 457.
    image: {
      src: "/images/championships/aprilia-garage.jpg",
      alt: "Aprilia race bike being prepared in the Tecnica Moto Racing garage",
      width: 698,
      height: 768,
      objectPosition: "center 38%",
      credit: TEAM_PHOTO_CREDIT,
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
      src: "/images/championships/suzuki-gsx-8r-cup-lineup.jpg",
      alt: "Suzuki GSX-8R Cup riders and bikes lined up at Misano, 2025 season",
      width: 1024,
      height: 682,
      objectPosition: "center 60%",
      credit: TEAM_PHOTO_CREDIT,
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
      src: "/images/racing/race-highlight.jpg",
      alt: "Tecnica Moto Racing riders on track",
      width: 1024,
      height: 681,
      credit: TEAM_PHOTO_CREDIT,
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
      src: "/images/racing/race-highlight.jpg",
      alt: "Tecnica Moto Racing riders on track",
      width: 1024,
      height: 681,
      credit: TEAM_PHOTO_CREDIT,
    },
    logo: null,
    officialUrl: null,
    active: false,
    showOnHomepage: false,
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
];
