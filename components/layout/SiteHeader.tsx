"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { TricolorStripe } from "@/components/ui/TricolorStripe";
import { cn } from "@/lib/cn";
import type { Link as LinkItem, NavigationItem, SocialLink } from "@/lib/types";

type SiteHeaderProps = {
  navigation: readonly NavigationItem[];
  cta: LinkItem;
  socials: SocialLink[];
  contactEmail: string | null;
  labels: {
    mainNavigation: string;
    openMenu: string;
    closeMenu: string;
  };
};

const SCROLL_THRESHOLD = 24;

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

export function SiteHeader({ navigation, cta, socials, contactEmail, labels }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    const closeOnDesktop = window.matchMedia("(min-width: 64rem)");
    const handleBreakpoint = () => closeOnDesktop.matches && setIsMenuOpen(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    closeOnDesktop.addEventListener("change", handleBreakpoint);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      closeOnDesktop.removeEventListener("change", handleBreakpoint);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const isSolid = isScrolled || isMenuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ease-racing",
          isSolid ? "border-bone/10 bg-ink/85 backdrop-blur-lg" : "border-transparent bg-transparent",
        )}
      >
        <div className="container-site flex h-(--header-h) items-center justify-between gap-6">
          <Logo />
  
          <nav aria-label={labels.mainNavigation} className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-10">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative py-2 font-display text-[0.95rem] font-semibold uppercase tracking-[0.18em] text-bone/75 transition-colors duration-300 hover:text-bone"
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-racing transition-transform duration-500 ease-racing group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
  
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href={cta.href} size="sm" withArrow={false}>
                {cta.label}
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? labels.closeMenu : labels.openMenu}
              className="relative flex size-11 items-center justify-center border border-bone/20 lg:hidden"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute h-0.5 w-5 bg-bone transition-transform duration-300 ease-racing",
                  isMenuOpen ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute h-0.5 w-5 bg-bone transition-transform duration-300 ease-racing",
                  isMenuOpen ? "-rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Sibling of <header>, not a child: the header's backdrop-filter would
          become the containing block and collapse this fixed panel. */}
      <div
        id="mobile-menu"
        hidden={!isMenuOpen}
        className="fixed inset-x-0 bottom-0 top-(--header-h) z-40 animate-fade-in overflow-y-auto bg-ink lg:hidden"
      >
        <div className="container-site flex min-h-full flex-col justify-between gap-12 py-10">
          <nav aria-label={labels.mainNavigation}>
            <ul className="flex flex-col">
              {[...navigation, cta].map((item, index) => (
                <li key={item.href} className="overflow-hidden border-b border-bone/10">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-baseline justify-between py-4 font-display text-display-md font-bold uppercase text-bone transition-colors hover:text-racing"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs tracking-[0.2em] text-steel">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-6 text-bone">
            <TricolorStripe />
            {contactEmail && (
              <a href={`mailto:${contactEmail}`} className="font-mono text-sm tracking-[0.1em] text-mist">
                {contactEmail}
              </a>
            )}
            <SocialLinks links={socials} />
          </div>
        </div>
      </div>
    </>
  );
}
