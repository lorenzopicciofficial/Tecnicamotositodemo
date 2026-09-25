import { TEAM_PHOTO_CREDIT } from "@/data/sources";
import type { NewsArticle } from "@/lib/types";

/**
 * DEMO ARTICLES — headlines refer to real 2026 results, but the articles themselves
 * do not exist yet: copy and dates must come from the team. Images are archive photos
 * from the team's website and do not depict the races mentioned.
 */
export const news: NewsArticle[] = [
  {
    id: "news-misano-suzuki",
    slug: "misano-one-two-in-the-wet",
    title: "Misano: one-two in the wet",
    excerpt:
      "Demo article. Marco Como and Andrea Zappa finish P1 and P2 in a wet Suzuki GSX-8R Cup race. The full report will be written with the team.",
    category: "race-report",
    publishedAt: null,
    relatedRaceId: "suzuki-2026-misano",
    image: {
      src: "/images/news/news-on-track-46.jpg",
      alt: "Orange and white number 46 bike at speed on track",
      width: 1024,
      height: 682,
      credit: TEAM_PHOTO_CREDIT,
    },
    href: "#",
    verification: "placeholder",
  },
  {
    id: "news-vallelunga-aprilia",
    slug: "vallelunga-p2-benvenuti",
    title: "Vallelunga: P2 for Andrea Benvenuti",
    excerpt: "Demo article. Race report from the Aprilia RS 457 Trophy round at Vallelunga.",
    category: "race-report",
    publishedAt: null,
    relatedRaceId: "aprilia-2026-r1",
    image: {
      src: "/images/news/news-rider-leaning.jpg",
      alt: "Rider leaning a green and black bike through a corner",
      width: 658,
      height: 658,
      credit: TEAM_PHOTO_CREDIT,
    },
    href: "#",
    verification: "placeholder",
  },
  {
    id: "news-misano-preview",
    slug: "rs-457-trophy-final-round-misano",
    title: "RS 457 Trophy: final round at Misano",
    excerpt: "Demo article. Preview of the last round of the Aprilia RS 457 Trophy season.",
    category: "announcement",
    publishedAt: null,
    relatedRaceId: "aprilia-2026-r5",
    image: {
      src: "/images/news/news-on-track.jpg",
      alt: "Rider on a blue bike accelerating out of a corner",
      width: 1024,
      height: 682,
      credit: TEAM_PHOTO_CREDIT,
    },
    href: "#",
    verification: "placeholder",
  },
];
