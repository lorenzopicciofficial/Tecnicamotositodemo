import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { NewsCard } from "@/components/ui/NewsCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { hasPlaceholders } from "@/lib/content";
import type { NewsArticle } from "@/lib/types";

type NewsSectionProps = {
  articles: NewsArticle[];
};

export function NewsSection({ articles }: NewsSectionProps) {
  const copy = home.news;
  const [featured, ...others] = articles;

  if (!featured) return null;

  return (
    <section id="news" aria-labelledby="news-title" className="section-y bg-bone text-ink">
      <Container>
        <Reveal>
          <SectionHeading
            id="news-title"
            tone="light"
            eyebrow={copy.eyebrow}
            title={copy.title}
            action={
              <div className="flex flex-wrap items-center gap-4">
                {hasPlaceholders(articles) && <DemoBadge label={site.labels.demoArticles} className="text-ink" />}
                <Button href={copy.cta.href} variant="secondary" tone="light">
                  {copy.cta.label}
                </Button>
              </div>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-14 md:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <NewsCard article={featured} variant="featured" />
          </Reveal>

          {others.length > 0 && (
            <div className="flex flex-col gap-10 border-t border-ink/10 pt-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {others.map((article, index) => (
                <Reveal key={article.id} delay={120 + index * 100}>
                  <NewsCard article={article} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
