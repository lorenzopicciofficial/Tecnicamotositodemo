import type { Source } from "@/lib/types";

/**
 * Public sources used for factual content. Referenced by `sourceIds` in data files
 * and documented in docs/CONTENT_SOURCES.md.
 * Official team, championship and manufacturer sources take precedence over editorial ones.
 */
export const sources = {
  "tecnica-moto-site": {
    label: "Tecnica Moto Racing — official website",
    url: "https://www.tecnicamotoracing.it/",
    type: "official-team",
  },
  "aprilia-rs457-trophy": {
    label: "Trofeo Aprilia RS 457 — official website",
    url: "https://trofeoapriliars457.com/",
    type: "official-championship",
  },
  civ: {
    label: "CIV / Coppa Italia — official documentation",
    url: "https://www.civ.tv/",
    type: "official-championship",
  },
  "suzuki-press": {
    label: "Suzuki Italia — press area (GSX-8R Cup)",
    url: "https://press.suzuki.it/",
    type: "manufacturer",
  },
  "suzuki-moto": {
    label: "Suzuki Italia — motorcycles (GSX-8R Cup)",
    url: "https://moto.suzuki.it/",
    type: "manufacturer",
  },
} satisfies Record<string, Source>;

export type SourceId = keyof typeof sources;

/**
 * Photos taken from the team's current website. Rights belong to the team or its
 * photographers: fine for a private demo, to be cleared before any public release.
 */
export const TEAM_PHOTO_CREDIT = "Tecnica Moto Racing (tecnicamotoracing.it)";
