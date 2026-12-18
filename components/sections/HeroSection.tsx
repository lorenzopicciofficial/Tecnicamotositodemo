import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CoverImage } from "@/components/ui/CoverImage";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { ArrowRightIcon } from "@/components/ui/icons";
import { TricolorStripe } from "@/components/ui/TricolorStripe";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RaceEventWithDetails } from "@/lib/content";
import { formatDateRange, formatResult } from "@/lib/format";
import type { Team } from "@/lib/types";

type HeroSectionProps = {
  team: Team;
  nextRound: RaceEventWithDetails | null;
  highlight: RaceEventWithDetails | null;
};

const delay = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;

function InfoLink({ href, label, children, className }: { href: string; label: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={cn("group flex items-center justify-between gap-6 py-4", className)}>
      <span className="flex min-w-0 flex-col gap-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] sm:flex-row sm:items-center sm:gap-4">
        <span className="shrink-0 text-racing">{label}</span>
        <span className="text-bone sm:truncate">{children}</span>
      </span>
      <ArrowRightIcon className="size-4 shrink-0 text-mist transition-transform duration-500 ease-racing group-hover:translate-x-1" />
    </a>
  );
}

export function HeroSection({ team, nextRound, highlight }: HeroSectionProps) {
  const copy = home.hero;
  const podium = highlight?.resultsWithRiders.filter((result) => result.outcome === "classified" && result.position !== null) ?? [];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 -z-10 animate-hero-zoom">
        <CoverImage image={team.images.hero} sizes="100vw" priority />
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
          {copy.titleLines.map((line, index) => {
            const isHighlighted = index === copy.titleLines.length - 1;
            return (
              <span key={line} className={cn("block overflow-hidden pb-[0.05em]", isHighlighted && "mt-[0.06em]")}>
                <span className="block animate-rise" style={delay(200 + index * 140)}>
                  {isHighlighted ? (
                    // Marker-style highlight: background hugs the text like a selection.
                    <span className="bg-racing px-[0.08em] text-[calc(1em-5pt)] text-ink [box-decoration-break:clone]">
                      {line}
                    </span>
                  ) : (
                    line
                  )}
                </span>
              </span>
            );
          })}
        </h1>

        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="animate-fade-in lg:col-span-7" style={delay(600)}>
            <p className="font-display text-display-md font-bold uppercase text-bone">
              {copy.positioning.lead} <span className="text-racing">{copy.positioning.emphasis}</span>.
            </p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-mist md:text-lg">{copy.supporting}</p>
          </div>
          <div
            className="flex animate-fade-in flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end"
            style={delay(750)}
          >
            <Button href={copy.primaryCta.href}>{copy.primaryCta.label}</Button>
            <Button href={copy.secondaryCta.href} variant="secondary">
              {copy.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      {(nextRound || highlight) && (
        <div className="animate-fade-in border-t border-bone/10 bg-ink/70 backdrop-blur-sm" style={delay(900)}>
          <div className="container-site grid divide-y divide-bone/10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {nextRound && (
              <InfoLink href="#next-round" label={site.labels.nextRound} className="md:pr-8">
                {nextRound.circuit.name} · {formatDateRange(nextRound.startDate, nextRound.endDate)} ·{" "}
                <span className="text-mist">{nextRound.championship?.shortName}</span>
              </InfoLink>
            )}
            {highlight && (
              <InfoLink href="#results" label={site.labels.latestHighlight} className="md:pl-8">
                {highlight.circuit.name} {highlight.season} ·{" "}
                {podium.map((result) => `${formatResult(result)} ${result.rider?.lastName ?? ""}`).join(" · ")} ·{" "}
                <span className="text-mist">{highlight.championship?.shortName}</span>
              </InfoLink>
            )}
          </div>
        </div>
      )}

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
    </section>
  );
}
