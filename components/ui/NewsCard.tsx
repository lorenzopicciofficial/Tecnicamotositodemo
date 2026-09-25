import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { NewsArticle } from "@/lib/types";

type NewsCardProps = {
  article: NewsArticle;
  variant?: "featured" | "compact";
  className?: string;
};

export function NewsCard({ article, variant = "compact", className }: NewsCardProps) {
  const isFeatured = variant === "featured";

  return (
    <article className={cn("group relative", className)}>
      <a
        href={article.href}
        className={cn(
          "flex",
          isFeatured ? "flex-col gap-6" : "flex-row items-start gap-4 sm:gap-6 lg:flex-col xl:flex-row",
        )}
      >
        <div
          className={cn(
            "relative shrink-0 overflow-hidden bg-ink",
            isFeatured ? "aspect-[3/2] w-full" : "aspect-square w-[34%] sm:aspect-[3/2] sm:w-2/5 lg:w-full xl:w-2/5",
          )}
        >
          <Image
            src={article.image.src}
            alt={article.image.alt}
            fill
            sizes={isFeatured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1280px) 16vw, (min-width: 1024px) 36vw, (min-width: 640px) 40vw, 34vw"}
            className="object-cover transition-transform duration-[1200ms] ease-racing group-hover:scale-[1.04]"
          />
          <span className="absolute right-0 top-0 flex size-11 items-center justify-center bg-racing text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <ArrowUpRightIcon className="size-5" />
          </span>
        </div>

        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink/60">
            <span className="text-racing-deep">{site.labels.newsCategory[article.category]}</span>
            <span aria-hidden className={cn("h-px w-6 bg-ink/25", !isFeatured && "hidden sm:block")} />
            {article.publishedAt ? (
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            ) : (
              <span>{site.labels.demoContent}</span>
            )}
          </p>
          <h3
            className={cn(
              "mt-3 font-display font-bold uppercase text-ink text-balance transition-colors duration-300 group-hover:text-racing-deep",
              isFeatured ? "text-display-md" : "text-display-sm",
            )}
          >
            {article.title}
          </h3>
          <p
            className={cn(
              "mt-3 leading-relaxed text-ink/70",
              isFeatured ? "max-w-xl text-base md:text-lg" : "hidden text-sm sm:block",
            )}
          >
            {article.excerpt}
          </p>
        </div>
      </a>
    </article>
  );
}
