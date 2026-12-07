import { CalendarDays, Megaphone, Send } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { formatDate } from "@/lib/format";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Call for papers", "call-for-papers");
}

export default async function CallForPapersPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);
  const cfp = content?.callForPapers;

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Call for Papers"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Call for Papers" }]}
      />
      <div className="container-page py-14">
        {cfp?.isActive ? (
          <article className="mx-auto max-w-3xl overflow-hidden rounded-(--radius-card) bg-white shadow-(--shadow-soft)">
            <div className="bg-accent px-8 py-8 text-accent-fg md:px-10">
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase opacity-90">
                <Megaphone className="size-4" aria-hidden /> Now accepting submissions
              </p>
              <h2 className="mt-2 text-xl text-inherit sm:text-2xl md:text-3xl">{cfp.title || `Call for papers: ${journal.title}`}</h2>
              {cfp.deadline ? (
                <p className="mt-3 flex items-center gap-2 opacity-90">
                  <CalendarDays className="size-5" aria-hidden /> Submission deadline: {formatDate(cfp.deadline)}
                </p>
              ) : null}
            </div>
            <div className="p-8 md:p-10">
              <RichText value={cfp.body} />
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/${journal.slug}/submit`} variant="accent">
                  <Send className="size-4" aria-hidden /> Submit Manuscript
                </ButtonLink>
                <ButtonLink href={`/${journal.slug}/author-guidelines`} variant="accent-outline">
                  Author Guidelines
                </ButtonLink>
              </div>
            </div>
          </article>
        ) : (
          <EmptyState icon={Megaphone} title="No open call at the moment">
            <p>The journal accepts submissions at any time. See the submission page for details.</p>
            <ButtonLink href={`/${journal.slug}/submit`} variant="accent" className="mt-6">
              How to submit
            </ButtonLink>
          </EmptyState>
        )}
      </div>
    </>
  );
}
