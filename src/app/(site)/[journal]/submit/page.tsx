import { CheckCircle2, FileDown, Mail } from "lucide-react";
import Link from "next/link";

import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Submit a manuscript", "submit");
}

export default async function SubmitPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);
  const base = `/${journal.slug}`;
  const subject = encodeURIComponent(`Manuscript Submission – ${journal.shortTitle || journal.title}`);
  const body = encodeURIComponent(
    "Dear Editor,\n\nPlease find attached my manuscript for consideration.\n\nTitle:\nCorresponding author:\nAffiliation:\nPhone:\n\nKind regards,\n",
  );

  const steps = [
    {
      title: "Read the author guidelines",
      text: (
        <>
          Check the journal&apos;s <Link href={`${base}/author-guidelines`} className="font-semibold text-accent hover:underline">author guidelines</Link>{" "}
          and <Link href={`${base}/about`} className="font-semibold text-accent hover:underline">aims and scope</Link> to confirm your work is a good fit.
        </>
      ),
    },
    {
      title: "Prepare your manuscript",
      text: "Format your paper using the journal template, with the title, abstract, keywords, main text and references. Remove author names from the main file for blind review.",
    },
    {
      title: "Prepare a cover page",
      text: "Include the title, all authors' names, affiliations and ORCID iDs, and the corresponding author's email and phone number.",
    },
    {
      title: "Email your submission",
      text: "Send the manuscript (Word format) and cover page to the editorial office using the button on this page. You will receive an acknowledgement by email.",
    },
  ];

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Submit a Manuscript"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: base }, { label: "Submit" }]}
      />
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_340px]">
        <ol className="space-y-5">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft) md:p-7">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-lg font-bold text-accent-fg">
                {i + 1}
              </span>
              <div>
                <h2 className="text-lg">{s.title}</h2>
                <p className="mt-2 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="space-y-6">
          <div className="rounded-(--radius-card) bg-accent p-7 text-accent-fg shadow-(--shadow-soft)">
            <Mail className="size-8 opacity-90" aria-hidden />
            <h2 className="mt-3 text-xl text-inherit">Editorial office</h2>
            {journal.submissionEmail ? (
              <>
                <p className="mt-1 break-all opacity-90">{journal.submissionEmail}</p>
                <a
                  href={`mailto:${journal.submissionEmail}?subject=${subject}&body=${body}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-accent transition hover:bg-gold hover:text-ink"
                >
                  <Mail className="size-4" aria-hidden /> Email your manuscript
                </a>
              </>
            ) : (
              <p className="mt-2 opacity-90">The submission email will be published here soon.</p>
            )}
          </div>

          {content?.templateUrl ? (
            <a
              href={`${content.templateUrl}?dl=${encodeURIComponent(content.templateName ?? "manuscript-template")}`}
              className="flex items-center gap-3 rounded-(--radius-card) bg-white p-5 font-semibold text-ink shadow-(--shadow-soft) hover:text-accent"
            >
              <FileDown className="size-6 text-accent" aria-hidden /> Download the manuscript template
            </a>
          ) : null}

          <div className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
            <h2 className="text-lg">Before you send</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {["Original work, not under review elsewhere", "All authors have approved the submission", "References follow the journal style", "Figures and tables are clearly labelled"].map((t) => (
                <li key={t} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
