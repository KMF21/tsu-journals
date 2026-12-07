import { ArrowRight, FileText, Users } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { ABSTRACT_LIMITS, formatAuthors, formatDate, truncate } from "@/lib/format";
import type { ArticleSummary } from "@/sanity/lib/types";

export function LatestArticles({ articles }: { articles: ArticleSummary[] }) {
  return (
    <section aria-labelledby="latest-heading" className="bg-surface-alt py-20 md:py-24">
      <div className="container-page">
        <SectionTitle
          id="latest-heading"
          title="Latest Articles"
          subtitle="Recently published research across all TSU journals, free to read and download."
        />

        {articles.length ? (
          <ul className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => {
              const href = a.journal ? `/${a.journal.slug}/articles/${a.slug}` : "#";
              return (
                <li key={a._id}>
                  <article
                    style={{ "--card-accent": a.journal?.accent || "var(--primary)" } as CSSProperties}
                    className="group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) bg-white shadow-(--shadow-soft) transition hover:-translate-y-1 hover:shadow-(--shadow-lift)"
                  >
                    <div className="flex items-center justify-between bg-[var(--card-accent)] px-6 py-4 text-white">
                      <span className="font-heading font-bold tracking-wide">
                        {a.journal?.shortTitle || a.journal?.title}
                      </span>
                      {a.issue?.volume ? (
                        <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold">
                          Vol {a.issue.volume} · Issue {a.issue.issueNumber}
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-4 flex flex-wrap gap-2">
                        <span className="rounded-full bg-primary-tint px-3 py-1 text-xs font-semibold text-primary">
                          {a.articleType || "Research Article"}
                        </span>
                        <span className="rounded-full bg-gold-tint px-3 py-1 text-xs font-semibold text-gold-ink">
                          Open Access
                        </span>
                      </div>
                      <h3 className="font-serif text-lg leading-snug font-semibold sm:text-xl">
                        <Link href={href} className="after:absolute after:inset-0 hover:text-primary">
                          {a.title}
                        </Link>
                      </h3>
                      {a.abstract ? <p className="mt-3 text-[0.95rem]">{truncate(a.abstract, ABSTRACT_LIMITS.card)}</p> : null}
                      <div className="mt-auto space-y-2 border-t border-line pt-4 text-sm text-muted">
                        <p className="flex items-center gap-2">
                          <Users className="size-4 shrink-0" aria-hidden />
                          {formatAuthors(a.authors)}
                        </p>
                        {a.publishedDate ? (
                          <p className="flex items-center gap-2">
                            <FileText className="size-4 shrink-0" aria-hidden />
                            Published {formatDate(a.publishedDate)}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl bg-white px-8 py-12 text-center shadow-(--shadow-soft)">
            <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-primary-tint text-primary">
              <FileText className="size-7" aria-hidden />
            </span>
            <h3 className="text-xl">Articles coming soon</h3>
            <p className="mt-2">
              Published articles will appear here as soon as the first issue is released.
            </p>
            <Link href="/journals" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              Explore the journals <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
