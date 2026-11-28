import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { initials } from "@/lib/format";
import { urlFor } from "@/sanity/lib/image";
import type { JournalSummary } from "@/sanity/lib/types";

/** Journal directory as circular icon tiles, each in its journal's accent colour. */
export function JournalDirectory({ journals }: { journals: JournalSummary[] }) {
  return (
    <section aria-labelledby="journals-heading" className="py-20 md:py-24">
      <div className="container-page">
        <SectionTitle
          id="journals-heading"
          title="Our Journals"
          subtitle="Each department publishes its own peer-reviewed journal, with its own editors, scope and archive."
        />

        {journals.length ? (
          <>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-10">
              {journals.map((j) => (
                <li key={j._id} className="w-[calc(50%-0.75rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]">
                  <Link
                    href={`/${j.slug}`}
                    style={{ "--tile": j.accent || "var(--primary)" } as CSSProperties}
                    className="group flex flex-col items-center rounded-2xl px-4 py-6 text-center transition hover:bg-white hover:shadow-(--shadow-lift)"
                  >
                    <span className="mb-5 flex size-20 items-center justify-center overflow-hidden rounded-full bg-[var(--tile)] font-heading text-lg font-bold text-white shadow-[0_10px_24px_-10px_var(--tile)] transition group-hover:scale-105">
                      {j.logo ? (
                        <Image
                          src={urlFor(j.logo).width(160).height(160).url()}
                          alt=""
                          width={80}
                          height={80}
                          className="size-full object-cover"
                        />
                      ) : (
                        (j.shortTitle || initials(j.title)).slice(0, 5)
                      )}
                    </span>
                    <span className="font-heading text-lg font-semibold text-ink">{j.title}</span>
                    {j.department ? <span className="mt-1 text-sm text-muted">{j.department}</span> : null}
                    <span className="mt-2 text-xs font-medium text-muted">
                      {j.issueCount} {j.issueCount === 1 ? "issue" : "issues"} · {j.articleCount}{" "}
                      {j.articleCount === 1 ? "article" : "articles"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-12 text-center">
              <ButtonLink href="/journals" variant="outline">
                View all journals <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-dashed border-primary/25 bg-primary-tint/50 px-8 py-12 text-center md:flex-row md:text-left">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-(--shadow-soft)">
              <Clock3 className="size-9" aria-hidden />
            </span>
            <div>
              <h3 className="text-xl">The first journals are on their way</h3>
              <p className="mt-2">
                The Department of Accounting journal is being prepared for launch. More departmental journals will
                follow.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
