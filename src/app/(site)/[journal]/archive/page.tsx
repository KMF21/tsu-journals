import { Archive } from "lucide-react";

import { IssueCard } from "@/components/journal/IssueCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalArchive } from "@/sanity/lib/data";
import type { IssueCardData } from "@/sanity/lib/types";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Archive", "archive");
}

export default async function ArchivePage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const issues = await getJournalArchive(journal.slug);

  const byYear = new Map<number, IssueCardData[]>();
  for (const issue of issues) {
    const year = issue.year ?? 0;
    byYear.set(year, [...(byYear.get(year) ?? []), issue]);
  }
  const years = [...byYear.keys()].sort((a, b) => b - a);

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Archive"
        intro={issues.length ? `${issues.length} ${issues.length === 1 ? "issue" : "issues"} published` : undefined}
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Archive" }]}
      />
      <div className="container-page space-y-12 py-14">
        {years.length ? (
          years.map((year) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2 id={`year-${year}`} className="mb-6 flex items-center gap-4 text-xl sm:text-2xl">
                {year || "Undated"}
                <span aria-hidden className="h-px flex-1 bg-line" />
              </h2>
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                {(byYear.get(year) ?? []).map((issue) => (
                  <li key={issue._id}>
                    <IssueCard issue={issue} journal={journal} />
                  </li>
                ))}
              </ul>
            </section>
          ))
        ) : (
          <EmptyState icon={Archive} title="No issues yet">
            <p>Published issues will be listed here, newest first.</p>
          </EmptyState>
        )}
      </div>
    </>
  );
}
