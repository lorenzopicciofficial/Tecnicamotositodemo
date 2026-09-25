import Image from "next/image";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Ticker } from "@/components/ui/Ticker";
import { TricolorStripe } from "@/components/ui/TricolorStripe";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RaceWithDetails } from "@/lib/content";
import { formatDateRange, formatRound } from "@/lib/format";
import type { Team } from "@/lib/types";

type HeroSectionProps = {
  team: Team;
  nextRace: RaceWithDetails | null;
};

const delay = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;

export function HeroSection({ team, nextRace }: HeroSectionProps) {
  const copy = home.hero;
  const tickerItems = nextRace
    ? [
        `${site.labels.nextRace} — ${nextRace.circuit.name}`,
        formatRound(nextRace.round),
        formatDateRange(nextRace.startDate, nextRace.endDate),
        nextRace.championship?.name ?? site.labels.tbc,
        team.descriptor,
      ]
    : [team.descriptor];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 -z-10 animate-hero-zoom">
        <Image
          src={team.images.hero.src}
          alt={team.images.hero.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero-side" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero-bottom" />

      <Container className="flex flex-1 flex-col justify-end pt-[calc(var(--header-h)+4rem)] pb-10 md:pb-14">
        <div className="flex animate-fade-in flex-wrap items-center gap-x-4 gap-y-3" style={delay(100)}>
          <TricolorStripe />
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.26em] text-mist">{team.descriptor}</p>
          <DemoBadge label={site.demoNotice} className="text-bone" />
        </div>

        <h1 id="hero-title" className="mt-6 font-display text-display-2xl font-extrabold uppercase text-bone">
          {copy.titleLines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.05em]">
              <span
                className={cn("block animate-rise", index === copy.titleLines.length - 1 && "text-outline italic")}
                style={delay(200 + index * 140)}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="animate-fade-in lg:col-span-6" style={delay(600)}>
            <p className="max-w-xl font-display text-display-sm font-semibold uppercase text-bone text-balance">
              {team.headline}
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-mist md:text-lg">{team.tagline}</p>
          </div>
          <div
            className="flex animate-fade-in flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
            style={delay(750)}
          >
            <Button href={copy.primaryCta.href}>{copy.primaryCta.label}</Button>
            <Button href={copy.secondaryCta.href} variant="secondary">
              {copy.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute right-(--gutter) top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-mist [writing-mode:vertical-rl]">
          {site.labels.scroll}
        </span>
        <span className="relative h-20 w-px overflow-hidden bg-bone/15">
          <span className="absolute inset-0 animate-scroll-cue bg-racing" />
        </span>
      </div>

      <div className="border-t border-bone/10 bg-ink/60 backdrop-blur-sm">
        <Ticker items={tickerItems} className="py-4 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-mist" />
      </div>
    </section>
  );
}
