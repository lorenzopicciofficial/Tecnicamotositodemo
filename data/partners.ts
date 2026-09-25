import type { Partner } from "@/lib/types";

/**
 * Sponsors as listed on the team's current website (sponsor box).
 * Logos: files published on tecnicamotoracing.it, except Melotti Racing (official
 * logo from melottiracing.com). All are low-resolution: request vector files.
 * Tiers mirror the current site: one main sponsor, the others shown at equal size.
 */
const partner = (
  order: number,
  id: string,
  name: string,
  tier: Partner["tier"],
  logo: { file: string; width: number; height: number },
  url: string | null = null,
): Partner => ({
  id,
  name,
  tier,
  logo: { src: `/images/partners/${logo.file}`, alt: `${name} logo`, width: logo.width, height: logo.height },
  url,
  order,
  verification: "public-source",
  sourceIds: ["tecnica-moto-site"],
});

export const partners: Partner[] = [
  // Name read from the logo; the team's site uses "Nastrificio Assi" as alt text — to confirm.
  partner(1, "nastrificio-nassi", "Nastrificio Nassi", "title", { file: "nastrificio-nassi.png", width: 182, height: 71 }),
  partner(2, "gipiom", "GI.PI.OM Officine Meccaniche", "official", { file: "gipiom.png", width: 93, height: 35 }),
  partner(3, "melotti-racing", "Melotti Racing", "official", { file: "melotti-racing.png", width: 232, height: 50 }, "https://www.melottiracing.com/"),
  partner(4, "givi", "GIVI", "official", { file: "givi.png", width: 78, height: 30 }, "https://www.givi.it/"),
  partner(5, "mafalda", "Mafalda", "official", { file: "mafalda.png", width: 100, height: 33 }),
  partner(6, "moto-club-desio", "Moto Club Desio", "official", { file: "moto-club-desio.png", width: 83, height: 44 }, "http://www.motoclubdesio.it/"),
  partner(7, "manzoni", "Manzoni", "official", { file: "manzoni.png", width: 99, height: 49 }),
  partner(8, "retissima", "Retissima", "official", { file: "retissima.png", width: 100, height: 31 }),
];
