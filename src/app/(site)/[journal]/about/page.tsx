import { Info } from "lucide-react";
import Image from "next/image";

import { JournalInfoPanel } from "@/components/journal/JournalInfoPanel";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "About the journal", "about");
}

export default async function JournalAboutPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="About the Journal"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "About" }]}
      />
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-8">
          <section className="rounded-(--radius-card) bg-white p-7 shadow-(--shadow-soft) md:p-10">
            <h2 className="mb-6 text-xl sm:text-2xl">Aims and Scope</h2>
            {content?.aimsAndScope?.length ? (
              <RichText value={content.aimsAndScope} />
            ) : (
              <p className="text-muted">The aims and scope of this journal will be published here soon.</p>
            )}
          </section>

          {content?.indexing?.length ? (
            <section className="rounded-(--radius-card) bg-white p-7 shadow-(--shadow-soft) md:p-10">
              <h2 className="mb-6 text-xl sm:text-2xl">Indexing &amp; Abstracting</h2>
              <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {content.indexing.map((ix) => (
                  <li key={ix._key}>
                    <a
                      href={ix.url ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full items-center gap-3 rounded-xl border border-line p-4 transition hover:border-accent"
                    >
                      {ix.logo ? (
                        <Image src={urlFor(ix.logo).height(80).url()} alt="" width={40} height={40} className="object-contain" />
                      ) : null}
                      <span className="font-semibold text-ink">{ix.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {!content ? <EmptyState icon={Info} title="Details coming soon" /> : null}
        </div>
        <aside>
          <JournalInfoPanel journal={journal} startYear={content?.startYear} />
        </aside>
      </div>
    </>
  );
}
