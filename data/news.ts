import type { NewsArticle } from "@/lib/types";

/**
 * DEMO DATA — headlines and excerpts are generic placeholders.
 * `href` points to "#" until news pages exist.
 */
export const news: NewsArticle[] = [
  {
    id: "news-01",
    slug: "race-report-headline",
    title: "Race report headline: how the weekend unfolded",
    excerpt:
      "Placeholder excerpt. A short summary of the race weekend, the key moments on track and comments from the riders and the team.",
    category: "race-report",
    publishedAt: "2026-09-14",
    image: {
      src: "/images/news/news-01.svg",
      alt: "Placeholder: race track at sunset",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    href: "#",
    isPlaceholder: true,
  },
  {
    id: "news-02",
    slug: "inside-the-workshop",
    title: "Inside the workshop: preparing for the next round",
    excerpt: "Placeholder excerpt. A behind-the-scenes story about the work done between two race weekends.",
    category: "team",
    publishedAt: "2026-09-08",
    image: {
      src: "/images/news/news-02.svg",
      alt: "Placeholder: the team workshop",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    href: "#",
    isPlaceholder: true,
  },
  {
    id: "news-03",
    slug: "partner-announcement",
    title: "Partner announcement: headline placeholder",
    excerpt: "Placeholder excerpt. A short announcement presenting a partner and the goals of the collaboration.",
    category: "partners",
    publishedAt: "2026-09-01",
    image: {
      src: "/images/news/news-03.svg",
      alt: "Placeholder: close-up of a racing brake disc",
      width: 1200,
      height: 800,
      isPlaceholder: true,
    },
    href: "#",
    isPlaceholder: true,
  },
];
