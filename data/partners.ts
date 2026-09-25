import type { Partner, PartnerTier } from "@/lib/types";

/**
 * PLACEHOLDER partners — deliberately generic "Partner logo 0X" marks so they can't be
 * mistaken for real sponsors. To import official logos: add SVGs to
 * public/images/partners/ and replace these entries (name, tier, order, url).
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
      alt: `Partner logo placeholder ${number}`,
      width: 320,
      height: 120,
      isPlaceholder: true,
    },
    url: null,
    order: index + 1,
    verification: "placeholder",
  };
});
