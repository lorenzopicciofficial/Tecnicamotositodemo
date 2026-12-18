import { TEAM_PHOTO_CREDIT } from "@/data/sources";
import type { Team } from "@/lib/types";

/**
 * Team identity. History and contacts come from public sources (see data/sources.ts)
 * and still need confirmation from the team. Images are placeholders.
 */
export const team: Team = {
  name: "Tecnica Moto Racing",
  shortName: "TMR",
  descriptor: "Italian motorcycle racing team",
  foundedYear: 2004,
  // Official logo taken from the team's current website (low-res PNG): ask for the vector file.
  // The light version is derived from it (dark strokes turned light, spark colours kept).
  logo: {
    light: {
      src: "/images/brand/tecnica-moto-logo-light.png",
      alt: "Tecnica Moto Racing Team",
      width: 900,
      height: 241,
    },
    dark: {
      src: "/images/brand/tecnica-moto-logo.png",
      alt: "Tecnica Moto Racing Team",
      width: 900,
      height: 241,
    },
  },
  intro: [
    "Tecnica Moto Racing has been racing since 2004 — first as Mototecnica Racing Team, then under the Tecnica Moto name.",
    "Over the years the team has competed across national trophies and championships, preparing bikes, supporting riders at the track and bringing new riders into racing.",
  ],
  history: [
    {
      yearLabel: "2004",
      title: "Mototecnica Racing Team",
      description: "The racing activity starts under its original name.",
      verification: "public-source",
      sourceIds: ["tecnica-moto-site"],
    },
    {
      yearLabel: "c. 2008",
      title: "Tecnica Moto",
      description: "The structure continues under the Tecnica Moto name, with Andrea Zappa moving from riding to team management.",
      verification: "public-source",
      sourceIds: ["tecnica-moto-site"],
    },
    {
      yearLabel: "2026",
      title: "Two national programs",
      description: "Aprilia RS 457 Trophy and Suzuki GSX-8R Cup.",
      verification: "public-source",
      sourceIds: ["aprilia-rs457-trophy", "civ", "suzuki-press"],
    },
  ],
  facts: [
    { label: "Racing since", value: "2004" },
    { label: "Location", value: "Capiago Intimiano, Italy" },
    { label: "Discipline", value: "Motorcycle racing" },
  ],
  location: {
    city: "Capiago Intimiano",
    country: "Italy",
    fullAddress: "Via Cacciatori delle Alpi 1A, Capiago Intimiano, Italy",
    showFullAddress: false,
  },
  images: {
    // Low resolution (1024 px): ask the team for the original files.
    hero: {
      src: "/images/hero/hero-main.jpg",
      alt: "Tecnica Moto Racing rider leaning an orange number 46 bike into a corner",
      width: 1024,
      height: 682,
      objectPosition: "62% center",
      credit: TEAM_PHOTO_CREDIT,
    },
    primary: {
      src: "/images/team/team-garage.jpg",
      alt: "Race bikes number 46 and 27 in the Tecnica Moto Racing garage",
      width: 1024,
      height: 683,
      objectPosition: "28% center",
      credit: TEAM_PHOTO_CREDIT,
    },
    secondary: {
      src: "/images/team/team-detail.jpg",
      alt: "Tail section of a race bike with Kit3 and Tecnica Moto Racing branding",
      width: 1024,
      height: 684,
      objectPosition: "center 30%",
      credit: TEAM_PHOTO_CREDIT,
    },
  },
  contacts: {
    general: "info@tecnicamotoracing.it",
    partnerships: null,
    media: null,
  },
  // Add official profiles here once confirmed by the team.
  socials: [],
};
