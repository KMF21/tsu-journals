import Link from "next/link";

import type { JournalChrome } from "@/sanity/lib/types";

import { JournalMark } from "./JournalMark";
import { JournalNav } from "./JournalNav";

export function journalNavItems(journal: Pick<JournalChrome, "slug" | "hasCallForPapers">) {
  const base = `/${journal.slug}`;
  return [
    { href: base, label: "Home" },
    { href: `${base}/about`, label: "About" },
    { href: `${base}/editorial-board`, label: "Editorial Board" },
    { href: `${base}/author-guidelines`, label: "Author Guidelines" },
    { href: `${base}/archive`, label: "Archive" },
    ...(journal.hasCallForPapers ? [{ href: `${base}/call-for-papers`, label: "Call for Papers" }] : []),
    { href: `${base}/policies`, label: "Policies" },
    { href: `${base}/contact`, label: "Contact" },
  ];
}

/** The journal's own header in its accent colour: mark, full title, identifiers, nav and CTA. */
export function JournalHeader({ journal }: { journal: JournalChrome }) {
  const base = `/${journal.slug}`;
  const issn = [
    journal.issnPrint ? `ISSN ${journal.issnPrint} (Print)` : null,
    journal.issnOnline ? `ISSN ${journal.issnOnline} (Online)` : null,
  ].filter(Boolean);

  return (
    <header className="relative isolate overflow-hidden bg-accent text-accent-fg">
      <span aria-hidden className="absolute -top-24 -right-20 -z-10 size-80 rounded-full bg-white/[0.07]" />
      <div className="container-page">
        <div className="flex items-center gap-4 border-b border-current/15 py-4 sm:py-5 md:gap-5">
          <JournalMark logo={journal.logo} label={journal.shortTitle || journal.title} size={60} />
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase">
              {journal.shortTitle}
              {journal.department ? <span className="hidden sm:inline"> · {journal.department}</span> : null}
            </p>
            <Link href={base} className="block">
              <span className="block font-heading text-lg leading-tight font-bold sm:text-xl md:text-2xl">{journal.title}</span>
            </Link>
            {issn.length ? (
              <p className="mt-1 flex flex-wrap gap-x-2 text-[0.7rem] sm:text-xs">
                {issn.map((x, i) => (
                  <span key={x} className="whitespace-nowrap">
                    {i ? <span aria-hidden className="mr-2">·</span> : null}
                    {x}
                  </span>
                ))}
              </p>
            ) : null}
          </div>
        </div>
        <JournalNav
          items={journalNavItems(journal)}
          home={base}
          cta={{ href: `${base}/submit`, label: "Submit Manuscript" }}
        />
      </div>
    </header>
  );
}
