/**
 * Content model shared by data files and components.
 * See docs/CONTENT_MODEL.md.
 *
 * Every factual record carries a `verification` so verified information and
 * placeholders are never mixed silently:
 * - "confirmed":     confirmed directly by Tecnica Moto Racing
 * - "public-source": taken from public sources (see data/sources.ts), awaiting team confirmation
 * - "placeholder":   demo content, must be replaced
 * Nullable fields render as "TBC" instead of inventing a value.
 */

export type ContentStatus = "confirmed" | "public-source" | "placeholder";

export type SourceType = "official-team" | "official-championship" | "manufacturer" | "editorial";

export type Source = {
  label: string;
  url: string;
  type: SourceType;
};

export type Sourced = {
  verification: ContentStatus;
  sourceIds?: string[];
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, for custom crops of racing photography (e.g. "70% 40%"). */
  objectPosition?: string;
  isPlaceholder?: boolean;
  credit?: string;
};

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "x" | "tiktok" | "linkedin";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export type Link = {
  label: string;
  href: string;
};

export type NavigationItem = Link;

export type HistoryMilestone = Sourced & {
  yearLabel: string;
  title: string;
  description: string;
};

export type Team = {
  name: string;
  /** Official logo: `light` for dark backgrounds, `dark` for light ones. */
  logo: { light: ImageAsset; dark: ImageAsset } | null;
  shortName: string;
  descriptor: string;
  foundedYear: number;
  intro: string[];
  history: HistoryMilestone[];
  facts: { label: string; value: string | null }[];
  location: {
    city: string | null;
    country: string;
    /** Registered address: stored for completeness, displayed only if `showFullAddress`. */
    fullAddress: string | null;
    showFullAddress: boolean;
  };
  images: {
    hero: ImageAsset;
    primary: ImageAsset;
    secondary: ImageAsset;
  };
  contacts: {
    general: string | null;
    partnerships: string | null;
    media: string | null;
  };
  /** Only verified profiles: an empty list hides every social link. */
  socials: SocialLink[];
};

export type TeamMember = Sourced & {
  id: string;
  firstName: string;
  lastName: string;
  role: string | null;
  highlights: string[];
  bio: string | null;
  portrait: ImageAsset | null;
  featured: boolean;
};

export type Championship = Sourced & {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  season: number | null;
  bike: string | null;
  description: string;
  image: ImageAsset;
  logo: ImageAsset | null;
  officialUrl: string | null;
  active: boolean;
  showOnHomepage: boolean;
};

export type RiderRole = "rider" | "wildcard";

export type Rider = Sourced & {
  id: string;
  firstName: string;
  lastName: string;
  number: string | null;
  championshipId: string;
  season: number;
  role: RiderRole;
  /** Links a rider to a staff profile (e.g. the team manager racing as a wildcard). */
  teamMemberId?: string;
  nationality: string | null;
  portrait: ImageAsset | null;
  bio: string | null;
  active: boolean;
};

export type RaceStatus = "upcoming" | "completed" | "cancelled";

export type ResultOutcome = "classified" | "dnf" | "dns" | "dsq";

export type RaceResult = {
  riderId: string;
  session: string | null;
  position: number | null;
  outcome: ResultOutcome;
  points: number | null;
};

export type RaceEvent = Sourced & {
  id: string;
  championshipId: string;
  season: number;
  round: number | null;
  circuit: {
    name: string;
    city: string | null;
    country: string | null;
  };
  startDate: string | null;
  endDate: string | null;
  status: RaceStatus;
  label: string | null;
  conditions: string | null;
  results: RaceResult[];
  /** Featured on the homepage as a race highlight; lower order comes first. */
  highlightOrder: number | null;
  image: ImageAsset;
};

export type Service = Sourced & {
  id: string;
  title: string;
  summary: string;
  context: string[];
};

export type NewsCategory = "race-report" | "team-news" | "behind-the-scenes" | "technical" | "announcement";

export type NewsArticle = Sourced & {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  publishedAt: string | null;
  relatedRaceId: string | null;
  image: ImageAsset;
  href: string;
};

export type PartnerTier = "title" | "premium" | "official" | "technical";

export type Partner = Sourced & {
  id: string;
  name: string;
  tier: PartnerTier;
  logo: ImageAsset;
  url: string | null;
  order: number;
};

export type GalleryLayout = "default" | "wide" | "tall";

export type GalleryCategory =
  | "on-track"
  | "riders"
  | "garage"
  | "technical"
  | "grid"
  | "paddock"
  | "podium"
  | "wet-race";

export type GalleryItem = Sourced & {
  id: string;
  image: ImageAsset;
  caption: string | null;
  category: GalleryCategory;
  raceId: string | null;
  layout: GalleryLayout;
};
