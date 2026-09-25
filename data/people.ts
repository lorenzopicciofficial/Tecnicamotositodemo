import type { TeamMember } from "@/lib/types";

/**
 * Team staff. Roles from public sources, pending confirmation.
 * Personal phone numbers are intentionally not stored.
 */
export const people: TeamMember[] = [
  {
    id: "andrea-zappa",
    firstName: "Andrea",
    lastName: "Zappa",
    role: "Team Manager",
    highlights: ["Team manager", "Former racer", "Riding instructor"],
    bio: "From rider to team manager. His racing experience includes Spanish and European events and wildcard appearances at world level; today he leads the team and teaches riding on track.",
    portrait: {
      src: "/images/team/andrea-zappa.svg",
      alt: "Placeholder portrait of Andrea Zappa, team manager",
      width: 1200,
      height: 1500,
      isPlaceholder: true,
    },
    featured: true,
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
  {
    id: "elena-barolo",
    firstName: "Elena",
    lastName: "Barolo",
    // Role not stated in the available public material.
    role: null,
    highlights: [],
    bio: null,
    portrait: null,
    featured: false,
    verification: "public-source",
    sourceIds: ["tecnica-moto-site"],
  },
];
