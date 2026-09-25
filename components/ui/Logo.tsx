import Link from "next/link";
import { team } from "@/data/team";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

/**
 * PLACEHOLDER wordmark built from the team name. Replace with the official
 * SVG logo (public/images/brand/) once provided by the team.
 */
export function Logo({ className }: LogoProps) {
  const [firstWord, ...otherWords] = team.name.split(" ");

  return (
    <Link href="/" aria-label={`${team.name} — home`} className={cn("group inline-flex items-center gap-3", className)}>
      <span
        aria-hidden
        className="clip-corner flex h-10 items-center bg-racing px-2.5 font-display text-lg font-extrabold italic tracking-wide text-white transition-colors duration-300 group-hover:bg-racing-deep"
      >
        {team.shortName}
      </span>
      <span aria-hidden className="flex flex-col font-display uppercase leading-none">
        <span className="text-xl font-extrabold tracking-[0.1em] text-bone">{firstWord}</span>
        <span className="mt-1 text-[0.68rem] font-semibold tracking-[0.36em] text-steel">{otherWords.join(" ")}</span>
      </span>
    </Link>
  );
}
