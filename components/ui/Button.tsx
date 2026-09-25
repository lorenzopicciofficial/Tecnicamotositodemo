import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
type ButtonTone = "dark" | "light";
type ButtonSize = "md" | "sm";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Background the button sits on: adjusts secondary/ghost colors. */
  tone?: ButtonTone;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
};

const baseClass =
  "group relative inline-flex items-center justify-center gap-3 font-display text-[0.95rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ease-racing";

const variantClass: Record<ButtonVariant, Record<ButtonTone, string>> = {
  primary: {
    dark: "clip-corner bg-racing text-white hover:bg-racing-deep",
    light: "clip-corner bg-racing text-white hover:bg-racing-deep",
  },
  secondary: {
    dark: "border border-bone/35 text-bone hover:border-bone hover:bg-bone hover:text-ink",
    light: "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-bone",
  },
  ghost: {
    dark: "text-bone hover:text-white",
    light: "text-ink hover:text-racing-deep",
  },
  /** For accent (racing red) backgrounds. */
  inverse: {
    dark: "clip-corner bg-white text-racing-deep hover:bg-ink hover:text-white",
    light: "clip-corner bg-white text-racing-deep hover:bg-ink hover:text-white",
  },
};

const sizeClass: Record<ButtonSize, string> = {
  md: "min-h-14 px-7",
  sm: "min-h-11 px-5 text-[0.85rem]",
};

const isInternalRoute = (href: string) => href.startsWith("/") && !href.startsWith("//");
const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Button({
  href,
  children,
  variant = "primary",
  tone = "dark",
  size = "md",
  withArrow = true,
  className,
}: ButtonProps) {
  const classes = cn(baseClass, variantClass[variant][tone], variant === "ghost" ? "py-2" : sizeClass[size], className);
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-500 ease-racing group-hover:translate-x-1" />
      )}
      {variant === "ghost" && (
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-100 bg-racing transition-transform duration-500 ease-racing group-hover:scale-x-50"
        />
      )}
    </>
  );

  if (isInternalRoute(href)) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
