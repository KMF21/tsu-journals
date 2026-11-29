import { ArrowRight, ChevronRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { initials } from "@/lib/format";
import { urlFor } from "@/sanity/lib/image";
import type { JournalSummary } from "@/sanity/lib/types";

/**
 * Journal directory in each journal's accent colour: full-width list cards on
 * phones, circular icon tiles from the sm breakpoint up.
 */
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
            <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-10">
              {journals.map((j) => (
                <li key={j._id} className="w-full sm:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]">
                  <Link
                    href={`/${j.slug}`}
                    style={{ "--tile": j.accent || "var(--primary)" } as CSSProperties}
                    className="group flex h-full items-center gap-4 rounded-2xl border border-l-4 border-black/5 border-l-[var(--tile)] bg-[color-mix(in_srgb,var(--tile)_5%,white)] p-4 text-left shadow-(--shadow-soft) transition sm:flex-col sm:gap-0 sm:border-0 sm:bg-transparent sm:px-4 sm:py-6 sm:text-center sm:shadow-none sm:hover:bg-white sm:hover:shadow-(--shadow-lift)"
                  >
                    <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--tile)] font-heading text-sm font-bold text-white shadow-[0_8px_18px_-8px_var(--tile)] transition group-hover:scale-105 sm:mb-5 sm:size-20 sm:text-lg sm:shadow-[0_10px_24px_-10px_var(--tile)]">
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
                    <span className="flex min-w-0 flex-1 flex-col sm:items-center">
                      <span className="font-heading text-base leading-snug font-semibold text-ink sm:text-lg">{j.title}</span>
                      {j.department ? <span className="mt-0.5 text-sm text-muted sm:mt-1">{j.department}</span> : null}
                      <span className="mt-1.5 text-xs font-medium text-muted sm:mt-2">
                        {j.issueCount} {j.issueCount === 1 ? "issue" : "issues"} · {j.articleCount}{" "}
                        {j.articleCount === 1 ? "article" : "articles"}
                      </span>
                    </span>
                    <ChevronRight
                      className="size-5 shrink-0 text-[var(--tile)] transition group-hover:translate-x-0.5 sm:hidden"
                      aria-hidden
                    />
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
