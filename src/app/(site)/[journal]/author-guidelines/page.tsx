import { FileDown, Send } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Author guidelines", "author-guidelines");
}

export default async function AuthorGuidelinesPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);
  const isGuide = /\.pdf$/i.test(content?.templateName ?? "");

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Author Guidelines"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Author Guidelines" }]}
      />
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0 rounded-(--radius-card) bg-white p-7 shadow-(--shadow-soft) md:p-10">
          {content?.authorGuidelines?.length ? (
            <RichText value={content.authorGuidelines} />
          ) : (
            <p className="text-muted">Detailed author guidelines will be published here soon. Contact the editorial office for guidance in the meantime.</p>
          )}
        </article>
        <aside className="space-y-6">
          {content?.templateUrl ? (
            <div className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
              <h2 className="text-lg">{isGuide ? "Author\u2019s guide" : "Manuscript template"}</h2>
              <p className="mt-2 text-sm">
                {isGuide
                  ? "Download the journal\u2019s author guide (PDF)."
                  : "Prepare your manuscript using the journal\u2019s template."}
              </p>
              <a
                href={`${content.templateUrl}?dl=${encodeURIComponent(content.templateName ?? "manuscript-template")}`}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg hover:bg-accent-strong"
              >
                <FileDown className="size-4" aria-hidden /> {isGuide ? "Download guide" : "Download template"}
              </a>
            </div>
          ) : null}
          <div className="rounded-(--radius-card) bg-accent p-6 text-accent-fg shadow-(--shadow-soft)">
            <h2 className="text-lg text-inherit">Ready to submit?</h2>
            <p className="mt-2 text-sm opacity-90">Follow the submission steps and send your manuscript to the editorial office.</p>
            <ButtonLink href={`/${journal.slug}/submit`} variant="solid-light" className="mt-4 !px-5 !py-2.5 text-sm">
              <Send className="size-4" aria-hidden /> Submit Manuscript
            </ButtonLink>
          </div>
        </aside>
      </div>
    </>
  );
}
