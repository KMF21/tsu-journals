import { licenseInfo } from "@/lib/licenses";
import type { JournalChrome } from "@/sanity/lib/types";

/** "Journal information" table used on the journal home sidebar and About page. */
export function JournalInfoPanel({
  journal,
  startYear,
  title = "Journal information",
}: {
  journal: JournalChrome;
  startYear?: number | null;
  title?: string;
}) {
  const license = licenseInfo(journal.license);
  const rows: [string, React.ReactNode][] = [
    ["Publisher", journal.publisher || "Taraba State University, Jalingo"],
    ["Department", journal.department],
    ["Faculty", journal.faculty],
    ["ISSN (Print)", journal.issnPrint],
    ["ISSN (Online)", journal.issnOnline],
    ["Frequency", journal.publicationFrequency],
    ["Language", journal.language],
    ["First published", startYear ? String(startYear) : null],
    [
      "Licence",
      <a key="lic" href={license.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
        {license.short}
      </a>,
    ],
    [
      "Contact",
      journal.contactEmail || journal.submissionEmail ? (
        <a key="mail" href={`mailto:${journal.contactEmail || journal.submissionEmail}`} className="break-all text-accent hover:underline">
          {journal.contactEmail || journal.submissionEmail}
        </a>
      ) : null,
    ],
  ];

  return (
    <section aria-label={title} className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
      <h2 className="mb-4 flex items-center gap-3 text-lg">
        <span aria-hidden className="h-5 w-1 rounded-full bg-accent" />
        {title}
      </h2>
      <dl className="divide-y divide-line text-sm">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5">
              <dt className="font-medium text-muted">{k}</dt>
              <dd className="text-ink">{v}</dd>
            </div>
          ))}
      </dl>
    </section>
  );
}
