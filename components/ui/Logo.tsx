import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/team";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  /** Visual height of the logo; width follows the image ratio. */
  size?: "md" | "lg";
};

const heightClass = { md: "h-9 md:h-11", lg: "h-12 md:h-14" } as const;

/** Official team logo (light version for dark backgrounds), with a text fallback. */
export function Logo({ className, size = "md" }: LogoProps) {
  const logo = team.logo?.light;

  return (
    <Link href="/" aria-label={`${team.name} — home`} className={cn("group inline-flex items-center", className)}>
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          className={cn("w-auto transition-opacity duration-300 group-hover:opacity-85", heightClass[size])}
        />
      ) : (
        <span className="font-display text-xl font-extrabold uppercase italic tracking-[0.08em] text-bone">
          {team.name}
        </span>
      )}
    </Link>
  );
}
