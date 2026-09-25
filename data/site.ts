import type { NavigationItem } from "@/lib/types";

/**
 * Global site settings, SEO defaults and UI labels.
 * Labels are kept here (not in components) to prepare a future i18n setup.
 */
export const site = {
  name: "Tecnica Moto Racing",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  dateLocale: "en-GB",

  /** Shows demo markers and blocks search engine indexing. Set to false only for production. */
  isDemo: true,
  demoNotice: "Concept demo · Content to be confirmed",

  seo: {
    title: "Tecnica Moto Racing — Italian Motorcycle Racing Team",
    titleTemplate: "%s — Tecnica Moto Racing",
    // PLACEHOLDER: final description to be written with the team.
    description:
      "Tecnica Moto Racing is an Italian motorcycle racing team. Discover the team, the riders, the championships and the latest news from the paddock.",
    ogImageAlt: "Tecnica Moto Racing — Italian Motorcycle Racing Team",
  },

  navigation: [
    { label: "Team", href: "/#team" },
    { label: "Racing", href: "/#racing" },
    { label: "Riders", href: "/#riders" },
    { label: "News", href: "/#news" },
    { label: "Partners", href: "/#partners" },
  ] satisfies NavigationItem[],

  headerCta: { label: "Contact", href: "/#contact" },

  legalLinks: [
    { label: "Privacy policy", href: "#" },
    { label: "Cookie policy", href: "#" },
  ] satisfies NavigationItem[],

  // PLACEHOLDER: company name, VAT number and registered office to be provided.
  companyDetails: null as string | null,

  labels: {
    tbc: "TBC",
    numberPlaceholder: "00",
    round: "Round",
    date: "Date",
    circuit: "Circuit",
    country: "Country",
    season: "Season",
    category: "Category",
    bike: "Bike",
    nationality: "Nationality",
    championship: "Championship",
    position: "Pos",
    rider: "Rider",
    session: "Session",
    points: "Pts",
    latestRace: "Latest race",
    nextRace: "Next race",
    upcoming: "Coming up",
    demoContent: "Demo content",
    mockData: "Mock data",
    placeholderLogos: "Placeholder logos",
    swipe: "Swipe",
    riders: "Riders",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    scroll: "Scroll",
    raceStatus: {
      upcoming: "Upcoming",
      completed: "Completed",
      cancelled: "Cancelled",
    },
    resultStatus: {
      classified: "",
      dnf: "DNF",
      dns: "DNS",
      dsq: "DSQ",
    },
    newsCategory: {
      "race-report": "Race report",
      team: "Team",
      riders: "Riders",
      partners: "Partners",
    },
    partnerTier: {
      title: "Title partner",
      premium: "Premium partners",
      official: "Official partners",
      technical: "Technical partners",
    },
  },
} as const;
