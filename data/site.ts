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
  demoNotice: "Concept demo · Not an official website",

  seo: {
    title: "Tecnica Moto Racing — Italian motorcycle racing team since 2004",
    titleTemplate: "%s — Tecnica Moto Racing",
    description:
      "Tecnica Moto Racing is an Italian motorcycle racing team, racing since 2004. 2026 programs: Aprilia RS 457 Trophy and Suzuki GSX-8R Cup. Race support, bike rental, technical setup and rider coaching.",
    ogImageAlt: "Tecnica Moto Racing — Racing since 2004",
  },

  navigation: [
    { label: "Team", href: "/#team" },
    { label: "Racing", href: "/#racing" },
    { label: "Riders", href: "/#riders" },
    { label: "Services", href: "/#services" },
    { label: "News", href: "/#news" },
    { label: "Partners", href: "/#partners" },
  ] satisfies NavigationItem[],

  headerCta: { label: "Contact", href: "/#contact" },

  legalLinks: [
    { label: "Privacy policy", href: "#" },
    { label: "Cookie policy", href: "#" },
  ] satisfies NavigationItem[],

  // PLACEHOLDER: company name and VAT number to be provided by the team.
  companyDetails: null as string | null,

  labels: {
    tbc: "TBC",
    round: "Round",
    date: "Date",
    season: "Season",
    bike: "Bike",
    riders: "Riders",
    nextRound: "Next round",
    latestHighlight: "Race highlight",
    completed: "Completed",
    next: "Next",
    dateTbc: "Date TBC",
    wildcard: "Wildcard",
    all: "All",
    filterRiders: "Filter riders by championship",
    alsoClassified: "Team results",
    officialSite: "Official site",
    demoContent: "Demo content",
    demoArticles: "Demo articles",
    placeholderLogos: "Placeholder logos",
    placeholderImages: "Placeholder images",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    scroll: "Scroll",
    location: "Location",
    country: "Country",
    email: "Email",
    resultOutcome: {
      classified: "",
      dnf: "DNF",
      dns: "DNS",
      dsq: "DSQ",
    },
    newsCategory: {
      "race-report": "Race report",
      "team-news": "Team news",
      "behind-the-scenes": "Behind the scenes",
      technical: "Technical",
      announcement: "Announcement",
    },
    partnerTier: {
      title: "Title partner",
      premium: "Premium partners",
      official: "Official partners",
      technical: "Technical partners",
    },
  },
} as const;
