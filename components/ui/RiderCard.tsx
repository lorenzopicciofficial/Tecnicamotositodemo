import { CoverImage } from "@/components/ui/CoverImage";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { RiderWithChampionship } from "@/lib/content";

type RiderCardProps = {
  rider: RiderWithChampionship;
  className?: string;
};

/**
 * Mobile: compact roster row. Tablet/desktop: card.
 * Typographic by default (race number first); the portrait appears once provided.
 */
export function RiderCard({ rider, className }: RiderCardProps) {
  const isWildcard = rider.role === "wildcard";
  const numberLabel = rider.number ?? (isWildcard ? "WC" : "—");

  return (
    <article
      className={cn(
        "group relative flex items-center gap-5 border-b border-line py-4 transition-colors duration-500",
        "md:h-full md:flex-col md:items-stretch md:gap-0 md:border md:bg-carbon md:p-6 md:hover:border-bone/30",
        className,
      )}
    >
      {rider.portrait && (
        <div className="relative hidden aspect-[4/5] overflow-hidden md:mb-6 md:block">
          <CoverImage image={rider.portrait} sizes="(min-width: 1024px) 22vw, 46vw" />
        </div>
      )}

      <p className="w-20 shrink-0 font-display text-4xl font-extrabold italic leading-none text-racing transition-colors duration-500 md:w-auto md:text-[5.5rem] md:text-bone/60 md:text-outline md:group-hover:text-racing">
        <span className="sr-only">{rider.number ? "Race number " : ""}</span>
        {numberLabel}
      </p>

      <div className="min-w-0 flex-1 md:mt-auto md:pt-12">
        <h3 className="font-display uppercase leading-[0.92]">
          <span className="block text-base font-semibold text-mist md:text-xl">{rider.firstName}</span>
          <span className="block text-2xl font-extrabold text-bone md:text-display-sm">{rider.lastName}</span>
        </h3>
        <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-steel md:mt-5 md:border-t md:border-line md:pt-4">
          {rider.championship?.shortName ?? site.labels.tbc}
          {isWildcard && <span className="text-racing"> · {site.labels.wildcard}</span>}
        </p>
      </div>

      <span
        aria-hidden
        className="absolute bottom-0 left-0 hidden h-1 w-full origin-left scale-x-0 bg-racing transition-transform duration-700 ease-racing group-hover:scale-x-100 md:block"
      />
    </article>
  );
}
