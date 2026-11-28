import { Mail, MapPin, Phone, Send } from "lucide-react";

import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Contact", "contact");
}

export default async function JournalContactPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);

  const cards = [
    journal.submissionEmail
      ? { icon: Send, title: "Submissions", value: journal.submissionEmail, href: `mailto:${journal.submissionEmail}` }
      : null,
    journal.contactEmail
      ? { icon: Mail, title: "General enquiries", value: journal.contactEmail, href: `mailto:${journal.contactEmail}` }
      : null,
    content?.phone ? { icon: Phone, title: "Phone", value: content.phone, href: `tel:${content.phone.replace(/\s+/g, "")}` } : null,
    {
      icon: MapPin,
      title: "Address",
      value: content?.address || `${journal.department ? `${journal.department}, ` : ""}Taraba State University, Jalingo, Taraba State, Nigeria`,
      href: null,
    },
  ].filter((c): c is NonNullable<typeof c> => c !== null);

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Contact the Journal"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Contact" }]}
      />
      <div className="container-page py-14">
        <ul className="grid gap-5 md:grid-cols-2">
          {cards.map(({ icon: Icon, title, value, href }) => (
            <li key={title} className="flex gap-4 rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <h2 className="text-lg">{title}</h2>
                {href ? (
                  <a href={href} className="mt-1 block break-all hover:text-accent">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 whitespace-pre-line">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
