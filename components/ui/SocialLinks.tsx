import { socialIcons } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import type { SocialLink } from "@/lib/types";

type SocialLinksProps = {
  links: SocialLink[];
  className?: string;
};

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)}>
      {links.map((link) => {
        const Icon = socialIcons[link.platform];
        return (
          <li key={link.platform}>
            <a
              // Placeholder "#" until the team provides its official profiles.
              href={link.url ?? "#"}
              aria-label={link.label}
              {...(link.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex size-11 items-center justify-center border border-current/20 transition-colors duration-300 hover:border-racing hover:bg-racing hover:text-white"
            >
              <Icon className="size-[1.125rem]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
