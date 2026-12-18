import { TEAM_PHOTO_CREDIT } from "@/data/sources";
import { team } from "@/data/team";
import { mailto } from "@/lib/format";

/**
 * Homepage copy: section headings, intros and calls to action.
 * Short and factual by design — wording to be validated with the team.
 */
export const home = {
  hero: {
    titleLines: ["Tecnica Moto", "Racing Team"],
    positioning: { lead: "Racing since", emphasis: String(team.foundedYear) },
    supporting: "Italian motorcycle racing. Built in the paddock.",
    primaryCta: { label: "2026 season", href: "#racing" },
    secondaryCta: { label: "Race with us", href: "#services" },
  },

  team: {
    eyebrow: "The team",
    title: "From 2004 to the 2026 grid.",
    titleHighlights: ["2004", "2026"],
    managerEyebrow: "Team manager",
  },

  racing: {
    eyebrow: "2026 season",
    title: "On the grid in 2026.",
    highlightLabel: "Best result",
    nextLabel: "Next round",
  },

  highlights: {
    eyebrow: "Race highlights",
    title: "On the podium.",
  },

  riders: {
    eyebrow: "2026 riders",
    title: "The riders.",
  },

  nextRound: {
    eyebrow: "Next round",
    calendarTitle: "Season calendar",
  },

  services: {
    eyebrow: "Services",
    title: "Race with us.",
    intro: "The crew that runs our race programs can support yours — at the track, in the garage and on the bike.",
    cta: { label: "Ask the team", href: mailto(team.contacts.general, "Race with us") },
    note: "Availability and prices on request.",
    image: {
      src: "/images/services/mastergp-briefing.jpg",
      alt: "Riders listening to a briefing during a MasterGP riding course",
      width: 1024,
      height: 768,
      objectPosition: "center 40%",
      credit: TEAM_PHOTO_CREDIT,
    },
  },

  news: {
    eyebrow: "News",
    title: "From the paddock.",
    cta: { label: "All news", href: "#" },
  },

  partners: {
    eyebrow: "Partners",
    title: "Racing together.",
    intro: "The companies that support Tecnica Moto Racing on track, season after season.",
    becomePartner: {
      title: "Partner with us",
      text: "Put your brand on track with an Italian racing team: bikes, riders, garage and paddock.",
      cta: { label: "Partnership enquiry", href: mailto(team.contacts.general, "Partnership") },
    },
  },

  gallery: {
    eyebrow: "Gallery",
    title: "Racing up close.",
    cta: { label: "Full gallery", href: "#" },
  },

  finalCta: {
    eyebrow: team.name,
    title: "Be part of the race.",
    // Decorative background: rendered with empty alt text.
    backgroundImage: {
      src: "/images/cta/team-celebration.jpg",
      alt: "",
      width: 1024,
      height: 768,
      credit: TEAM_PHOTO_CREDIT,
    },
    cards: [
      {
        id: "race",
        title: "Race with us",
        text: "Race support, bike rental, technical setup and rider coaching.",
        cta: { label: "See services", href: "#services" },
      },
      {
        id: "partner",
        title: "Partner with us",
        text: "Sponsorship and partnership opportunities for the racing season.",
        cta: { label: "Partnership enquiry", href: mailto(team.contacts.general, "Partnership") },
      },
      {
        id: "contact",
        title: "Contact the team",
        text: team.contacts.general ?? "",
        cta: { label: "Write to us", href: mailto(team.contacts.general) },
      },
    ],
  },

  footer: {
    contactTitle: "Contact",
    exploreTitle: "Explore",
    legalTitle: "Legal",
  },
} as const;
