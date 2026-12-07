import { ShieldCheck } from "lucide-react";

import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { licenseInfo } from "@/lib/licenses";
import { getJournalContent } from "@/sanity/lib/data";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Journal policies", "policies");
}

export default async function PoliciesPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const c = await getJournalContent(journal.slug);
  const license = licenseInfo(journal.license);

  const sections = [
    { id: "peer-review", title: "Peer Review Policy", value: c?.peerReviewPolicy },
    { id: "ethics", title: "Publication Ethics", value: c?.ethicsPolicy },
    { id: "plagiarism", title: "Plagiarism Policy", value: c?.plagiarismPolicy },
    { id: "open-access", title: "Open Access Statement", value: c?.openAccessStatement },
    { id: "copyright", title: "Copyright Policy", value: c?.copyrightPolicy },
    { id: "archiving", title: "Archiving Policy", value: c?.archivingPolicy },
    { id: "fees", title: "Publication Fees", value: c?.publicationFees },
  ].filter((s) => s.value?.length);

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Journal Policies"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Policies" }]}
      />
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav aria-label="On this page" className="rounded-(--radius-card) bg-white p-5 shadow-(--shadow-soft)">
            <p className="mb-3 text-xs font-semibold tracking-wider text-muted uppercase">On this page</p>
            <ul className="space-y-1 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-lg px-3 py-2 hover:bg-accent-tint hover:text-accent">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#licence" className="block rounded-lg px-3 py-2 hover:bg-accent-tint hover:text-accent">
                  Licence
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-6">
          {sections.length === 0 ? (
            <EmptyState icon={ShieldCheck} title="Policies coming soon">
              <p>The journal&apos;s editorial and ethics policies will be published here.</p>
            </EmptyState>
          ) : null}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-6 rounded-(--radius-card) bg-white p-7 shadow-(--shadow-soft) md:p-10">
              <h2 className="mb-5 text-xl sm:text-2xl">{s.title}</h2>
              <RichText value={s.value} />
            </section>
          ))}
          <section id="licence" className="scroll-mt-6 rounded-(--radius-card) bg-white p-7 shadow-(--shadow-soft) md:p-10">
            <h2 className="mb-4 text-xl sm:text-2xl">Licence</h2>
            <p className="font-serif text-base leading-[1.8] sm:text-[1.075rem]">
              Articles in {journal.title} are published open access under the{" "}
              <a href={license.url} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
                {license.name} ({license.short})
              </a>{" "}
              licence, unless otherwise stated on the article.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
