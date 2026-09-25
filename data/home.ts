import { team } from "@/data/team";

const mailto = (address: string | null) => (address ? `mailto:${address}` : "#contact");

/**
 * Homepage copy: section headings, intros and calls to action.
 * DEMO COPY — tone of voice to be validated with the team.
 */
export const home = {
  hero: {
    titleLines: ["Tecnica Moto", "Racing"],
    primaryCta: { label: "Discover the team", href: "#team" },
    secondaryCta: { label: "Race weekend", href: "#race-weekend" },
  },

  team: {
    eyebrow: "01 — The team",
    title: "Italian precision. Racing mindset.",
    cta: { label: "Our story", href: "#" },
  },

  racing: {
    eyebrow: "02 — Racing",
    title: "Where we compete",
    intro:
      "Championships and categories will be confirmed with the team. This layout supports one or more series, each with its own riders and calendar.",
    cta: { label: "Full calendar", href: "#race-weekend" },
  },

  riders: {
    eyebrow: "03 — Riders",
    title: "The riders",
    intro: "The people who take the team to the track. Profiles, numbers and portraits will be provided by the team.",
  },

  raceWeekend: {
    eyebrow: "04 — Race weekend",
    title: "Latest race. Next round.",
    resultsTitle: "Results",
    nextCta: { label: "Full calendar", href: "#" },
    reportCta: { label: "Read the report", href: "#news" },
    noResults: "Results will be published at the end of the weekend.",
  },

  news: {
    eyebrow: "05 — News",
    title: "From the paddock",
    cta: { label: "All news", href: "#" },
  },

  partners: {
    eyebrow: "06 — Partners",
    title: "Racing together",
    intro:
      "Partners are part of the team. Their support makes every race weekend possible, and their brand travels with us on track, in the paddock and online.",
    becomePartner: {
      title: "Become a partner",
      text: "Associate your brand with an Italian racing team. Let's talk about visibility, hospitality and activation opportunities.",
      cta: { label: "Partnership enquiries", href: mailto(team.contacts.partnerships) },
    },
  },

  gallery: {
    eyebrow: "07 — Atmosphere",
    title: "Racing, up close",
    cta: { label: "Full gallery", href: "#" },
  },

  finalCta: {
    eyebrow: "Join the ride",
    title: "Be part of the race.",
    // Decorative background: rendered with empty alt text.
    backgroundImage: { src: "/images/cta/cta-background.svg", isPlaceholder: true },
    cards: [
      {
        id: "follow",
        title: "Follow the team",
        text: "Race weekends, behind the scenes and team news on social media.",
      },
      {
        id: "racing",
        title: "Discover the racing",
        text: "Championships, calendar and the latest results.",
        cta: { label: "Explore racing", href: "#racing" },
      },
      {
        id: "contact",
        title: "Contact the team",
        text: "Partnerships, media requests and general enquiries.",
        cta: { label: "Get in touch", href: mailto(team.contacts.general) },
      },
    ],
  },

  footer: {
    contactTitle: "Contact",
    exploreTitle: "Explore",
    legalTitle: "Legal",
    contactLabels: {
      general: "General",
      partnerships: "Partnerships",
      media: "Media",
    },
  },
} as const;
