import { ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

import { JournalCover } from "@/components/journal/JournalCover";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { journalThemeVars } from "@/lib/color";
import { pageMeta } from "@/lib/seo";
import { getJournalsDirectory } from "@/sanity/lib/data";
import type { DirectoryJournal } from "@/sanity/lib/types";

export const metadata: Metadata = pageMeta({
  title: "All Journals",
  description: "Browse the peer-reviewed, open-access journals published by the departments of Taraba State University, Jalingo.",
  path: "/journals",
});

function JournalCard({ j }: { j: DirectoryJournal }) {
  const issn = j.issnOnline || j.issnPrint;
  return (
    <article
      style={journalThemeVars(j.accent) as CSSProperties}
      className="journal-theme group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) bg-white shadow-(--shadow-soft) transition hover:-translate-y-1 hover:shadow-(--shadow-lift)"
    >
      <span aria-hidden className="h-1.5 bg-accent" />
      <div className="flex flex-1 gap-5 p-6">
        <JournalCover image={j.coverImage} title={j.title} shortTitle={j.shortTitle} className="w-24 shrink-0 self-start" sizes="96px" />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-xs font-bold tracking-wider text-accent uppercase">{j.shortTitle}</p>
          <h2 className="mt-1 text-lg leading-snug">
            <Link href={`/${j.slug}`} className="after:absolute after:inset-0 hover:text-accent">
              {j.title}
            </Link>
          </h2>
          {j.department ? <p className="mt-1 text-sm text-muted">{j.department}</p> : null}
          {j.description ? <p className="mt-3 line-clamp-3 text-sm">{j.description}</p> : null}
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs font-medium text-muted">
            {issn ? <span>ISSN {issn}</span> : null}
            {j.publicationFrequency ? <span>{j.publicationFrequency}</span> : null}
            <span>
              {j.issueCount} {j.issueCount === 1 ? "issue" : "issues"} · {j.articleCount}{" "}
              {j.articleCount === 1 ? "article" : "articles"}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-sm font-semibold text-accent">
        Visit journal <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
      </div>
    </article>
  );
}

export default async function JournalsPage() {
  const journals = await getJournalsDirectory();
  const active = journals.filter((j) => j.status !== "archived");
  const archived = journals.filter((j) => j.status === "archived");

  return (
    <>
      <PageTitleBand
        title="Our Journals"
        intro="Each department of Taraba State University publishes its own peer-reviewed, open-access journal."
        crumbs={[{ label: "Home", href: "/" }, { label: "Journals" }]}
      />
      <div className="container-page space-y-14 py-14">
        {active.length ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {active.map((j) => (
              <li key={j._id}>
                <JournalCard j={j} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState icon={BookOpen} title="The first journals are on their way" tone="platform">
            <p>The Department of Accounting journal is being prepared for launch. More departmental journals will follow.</p>
          </EmptyState>
        )}

        {archived.length ? (
          <section aria-labelledby="archived-heading">
            <h2 id="archived-heading" className="mb-6 text-xl text-muted">
              Archived journals
            </h2>
            <ul className="grid gap-6 opacity-80 md:grid-cols-2">
              {archived.map((j) => (
                <li key={j._id}>
                  <JournalCard j={j} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  );
}
