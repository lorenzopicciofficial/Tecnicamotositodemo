import type { Rider } from "@/lib/types";

/**
 * DEMO DATA — rider names, numbers and nationalities are placeholders.
 */
export const riders: Rider[] = [
  {
    id: "rider-one",
    slug: "rider-one",
    firstName: "Rider",
    lastName: "One",
    number: null,
    nationality: null,
    championshipId: "championship-a",
    bike: null,
    bio: "Placeholder bio: background, racing career and goals for the season.",
    portrait: {
      src: "/images/riders/rider-01.svg",
      alt: "Placeholder portrait of Rider One wearing a racing helmet",
      width: 1200,
      height: 1500,
      isPlaceholder: true,
    },
    socials: [],
    isPlaceholder: true,
  },
  {
    id: "rider-two",
    slug: "rider-two",
    firstName: "Rider",
    lastName: "Two",
    number: null,
    nationality: null,
    championshipId: "championship-a",
    bike: null,
    bio: "Placeholder bio: background, racing career and goals for the season.",
    portrait: {
      src: "/images/riders/rider-02.svg",
      alt: "Placeholder portrait of Rider Two wearing a racing helmet",
      width: 1200,
      height: 1500,
      isPlaceholder: true,
    },
    socials: [],
    isPlaceholder: true,
  },
  {
    id: "rider-three",
    slug: "rider-three",
    firstName: "Rider",
    lastName: "Three",
    number: null,
    nationality: null,
    championshipId: "championship-b",
    bike: null,
    bio: "Placeholder bio: background, racing career and goals for the season.",
    portrait: {
      src: "/images/riders/rider-03.svg",
      alt: "Placeholder portrait of Rider Three wearing a racing helmet",
      width: 1200,
      height: 1500,
      isPlaceholder: true,
    },
    socials: [],
    isPlaceholder: true,
  },
];
