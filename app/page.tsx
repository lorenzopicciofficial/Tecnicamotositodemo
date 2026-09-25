import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { NextRoundSection } from "@/components/sections/NextRoundSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { RaceHighlightsSection } from "@/components/sections/RaceHighlightsSection";
import { RaceWithUsSection } from "@/components/sections/RaceWithUsSection";
import { RacingSection } from "@/components/sections/RacingSection";
import { RidersSection } from "@/components/sections/RidersSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { home } from "@/data/home";
import { site } from "@/data/site";
import {
  getActiveChampionships,
  getFeaturedPeople,
  getGallery,
  getLatestNews,
  getNextRound,
  getPartnersByTier,
  getRaceHighlights,
  getRiders,
  getSeasonCalendar,
  getServices,
  getTeam,
} from "@/lib/content";

export default function HomePage() {
  const team = getTeam();
  const programs = getActiveChampionships();
  const nextRound = getNextRound();
  const highlights = getRaceHighlights();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: team.name,
    sport: "Motorcycle racing",
    foundingDate: String(team.foundedYear),
    url: site.url,
    ...(team.contacts.general ? { email: team.contacts.general } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Safe: values come from local data files and "<" is escaped.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <HeroSection team={team} nextRound={nextRound} highlight={highlights[0] ?? null} />
      <TeamSection team={team} people={getFeaturedPeople()} />
      <RacingSection programs={programs} />
      <RaceHighlightsSection highlights={highlights} />
      <RidersSection riders={getRiders()} programs={programs} />
      <NextRoundSection
        event={nextRound}
        calendar={nextRound ? getSeasonCalendar(nextRound.championshipId, nextRound.season) : []}
      />
      <RaceWithUsSection services={getServices()} image={home.services.image} />
      <NewsSection articles={getLatestNews(3)} />
      <PartnersSection groups={getPartnersByTier()} />
      <GallerySection items={getGallery()} />
      <FinalCtaSection />
    </>
  );
}
