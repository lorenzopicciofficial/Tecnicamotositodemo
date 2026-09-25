import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { RaceWeekendSection } from "@/components/sections/RaceWeekendSection";
import { RacingSection } from "@/components/sections/RacingSection";
import { RidersSection } from "@/components/sections/RidersSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { site } from "@/data/site";
import {
  getChampionships,
  getGallery,
  getLatestNews,
  getLatestRace,
  getPartnersByTier,
  getRiders,
  getTeam,
  getUpcomingRaces,
} from "@/lib/content";

export default function HomePage() {
  const team = getTeam();
  const upcomingRaces = getUpcomingRaces(3);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SportsTeam",
    name: team.name,
    sport: "Motorcycle racing",
    url: site.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output is safe here: all values come from local data files.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <HeroSection team={team} nextRace={upcomingRaces[0] ?? null} />
      <TeamSection team={team} />
      <RacingSection championships={getChampionships()} />
      <RidersSection riders={getRiders()} />
      <RaceWeekendSection latestRace={getLatestRace()} upcomingRaces={upcomingRaces} />
      <NewsSection articles={getLatestNews(3)} />
      <PartnersSection groups={getPartnersByTier()} />
      <GallerySection items={getGallery()} />
      <FinalCtaSection team={team} />
    </>
  );
}
