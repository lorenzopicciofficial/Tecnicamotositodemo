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
    hero: {
      src: "/images/hero/hero-main.svg",
      alt: "Placeholder: Tecnica Moto Racing bike on track",
      width: 2400,
      height: 1350,
      objectPosition: "70% center",
      isPlaceholder: true,
    },
    primary: {
      src: "/images/team/team-garage.svg",
      alt: "Placeholder: the Tecnica Moto Racing garage during a race weekend",
      width: 1600,
      height: 2000,
      isPlaceholder: true,
    },
    secondary: {
      src: "/images/team/team-detail.svg",
      alt: "Placeholder: brake disc and caliper detail",
      width: 1600,
      height: 1200,
      isPlaceholder: true,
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
