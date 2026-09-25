/**
 * Content model shared by data files and components.
 * See docs/CONTENT_MODEL.md. Fields that require client verification are
 * nullable: the UI renders a "TBC" label instead of inventing a value.
 */

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder?: boolean;
  credit?: string;
};

export type SocialPlatform = "instagram" | "facebook" | "youtube" | "x" | "tiktok" | "linkedin";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  url: string | null;
};

export type Link = {
  label: string;
  href: string;
};

export type NavigationItem = Link;

export type Team = {
  name: string;
  shortName: string;
  descriptor: string;
  headline: string;
  tagline: string;
  intro: string[];
  pillars: { title: string; description: string }[];
  facts: { label: string; value: string | null }[];
  foundedYear: number | null;
  basedIn: string | null;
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
  socials: SocialLink[];
};

export type Championship = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  season: number | null;
  description: string;
  image: ImageAsset;
  riderIds: string[];
  isPlaceholder: boolean;
};

export type Rider = {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  number: string | null;
  nationality: string | null;
  championshipId: string | null;
  bike: string | null;
  bio: string;
  portrait: ImageAsset;
  socials: SocialLink[];
  isPlaceholder: boolean;
};

export type RaceStatus = "upcoming" | "completed" | "cancelled";

export type ResultStatus = "classified" | "dnf" | "dns" | "dsq";

export type RaceResult = {
  riderId: string;
  session: string;
  position: number | null;
  status: ResultStatus;
  points: number | null;
};

export type Race = {
  id: string;
  championshipId: string;
  round: number | null;
  name: string;
  circuit: {
    name: string;
    city: string | null;
    country: string | null;
  };
  startDate: string;
  endDate: string;
  status: RaceStatus;
  results: RaceResult[];
  image: ImageAsset;
  isPlaceholder: boolean;
};

export type NewsCategory = "race-report" | "team" | "riders" | "partners";

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  publishedAt: string;
  image: ImageAsset;
  href: string;
  isPlaceholder: boolean;
};

export type PartnerTier = "title" | "premium" | "official" | "technical";

export type Partner = {
  id: string;
  name: string;
  tier: PartnerTier;
  logo: ImageAsset;
  url: string | null;
  order: number;
  isPlaceholder: boolean;
};

export type GalleryLayout = "default" | "wide" | "tall";

export type GalleryItem = {
  id: string;
  image: ImageAsset;
  caption: string | null;
  raceId: string | null;
  layout: GalleryLayout;
};
