import type { Partner, PartnerTier } from "@/lib/types";

/**
 * DEMO DATA — placeholder logos only. Real partners, tiers and display order
 * depend on sponsorship contracts and must be confirmed by the team.
 */
const tiers: PartnerTier[] = ["title", "premium", "premium", "official", "official", "official", "technical", "technical"];

export const partners: Partner[] = tiers.map((tier, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `partner-${number}`,
    name: `Partner ${number}`,
    tier,
    logo: {
      src: `/images/partners/partner-${number}.svg`,
      alt: `Partner ${number} logo (placeholder)`,
      width: 320,
      height: 120,
      isPlaceholder: true,
    },
    url: null,
    order: index + 1,
    isPlaceholder: true,
  };
});
