import type { Team } from "@/lib/types";

/**
 * DEMO DATA — generic copy only. No facts about the team have been verified:
 * history, founding year, base city and contacts must come from the client.
 */
export const team: Team = {
  name: "Tecnica Moto Racing",
  shortName: "TMR",
  descriptor: "Italian motorcycle racing team",
  headline: "Engineered to race. Driven by Italian passion.",
  tagline:
    "Technical precision, a competitive mindset and a team that works as one — from the workshop to the chequered flag.",
  intro: [
    "Placeholder introduction. This paragraph will tell who the team is, where it comes from and what drives it on every race weekend.",
    "A second short paragraph can describe the team's method: preparation in the workshop, data-driven decisions at the track and the people behind every result.",
  ],
  pillars: [
    {
      title: "Competition",
      description: "Every session is approached with one goal: getting the most out of rider and bike.",
    },
    {
      title: "Engineering",
      description: "Preparation, data and continuous development are part of the team's name.",
    },
    {
      title: "People",
      description: "Riders, technicians and mechanics working as a single racing unit.",
    },
    {
      title: "Italian identity",
      description: "A racing culture made of craft, attention to detail and passion for the sport.",
    },
  ],
  facts: [
    { label: "Founded", value: null },
    { label: "Base", value: "Italy" },
    { label: "Discipline", value: "Motorcycle racing" },
  ],
  foundedYear: null,
  basedIn: null,
  images: {
    hero: {
      src: "/images/hero/hero-main.svg",
      alt: "Placeholder: racing motorcycle at speed on track at sunset",
      width: 2400,
      height: 1350,
      isPlaceholder: true,
    },
    primary: {
      src: "/images/team/team-garage.svg",
      alt: "Placeholder: the team garage during a race weekend",
      width: 1600,
      height: 2000,
      isPlaceholder: true,
    },
    secondary: {
      src: "/images/team/team-detail.svg",
      alt: "Placeholder: close-up of a racing brake disc and caliper",
      width: 1600,
      height: 1200,
      isPlaceholder: true,
    },
  },
  // PLACEHOLDER: example.com addresses are reserved placeholders, replace with real contacts.
  contacts: {
    general: "info@example.com",
    partnerships: "partners@example.com",
    media: "media@example.com",
  },
  socials: [
    { platform: "instagram", label: "Instagram", url: null },
    { platform: "facebook", label: "Facebook", url: null },
    { platform: "youtube", label: "YouTube", url: null },
    { platform: "tiktok", label: "TikTok", url: null },
  ],
};
