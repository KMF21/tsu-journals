import { Users } from "lucide-react";

import { EditorCard } from "@/components/journal/EditorCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { getJournalContent } from "@/sanity/lib/data";
import type { BoardMemberData } from "@/sanity/lib/types";

const ROLE_ORDER = [
  "Editor-in-Chief",
  "Managing Editor",
  "Secretary",
  "Associate Editor",
  "Section Editor",
  "Editorial Board Member",
  "Advisory Board Member",
  "Editorial Assistant",
];

const ROLE_HEADINGS: Record<string, string> = {
  "Editor-in-Chief": "Editor-in-Chief",
  "Managing Editor": "Managing Editors",
  Secretary: "Secretary",
  "Associate Editor": "Associate Editors",
  "Section Editor": "Section Editors",
  "Editorial Board Member": "Editorial Board",
  "Advisory Board Member": "Advisory Board",
  "Editorial Assistant": "Editorial Assistants",
};

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params, "Editorial board", "editorial-board");
}

export default async function EditorialBoardPage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const content = await getJournalContent(journal.slug);
  const members = content?.editorialBoard ?? [];

  const groups = new Map<string, BoardMemberData[]>();
  for (const m of members) {
    const role = m.role && ROLE_ORDER.includes(m.role) ? m.role : "Editorial Board Member";
    groups.set(role, [...(groups.get(role) ?? []), m]);
  }
  const ordered = ROLE_ORDER.filter((r) => groups.has(r));

  return (
    <>
      <PageTitleBand
        tone="journal"
        title="Editorial Board"
        crumbs={[{ label: "Journals", href: "/journals" }, { label: journal.shortTitle || journal.title, href: `/${journal.slug}` }, { label: "Editorial Board" }]}
      />
      <div className="container-page space-y-12 py-14">
        {ordered.length ? (
          ordered.map((role) => {
            const list = groups.get(role) ?? [];
            const featured = role === "Editor-in-Chief";
            return (
              <section key={role} aria-labelledby={`role-${role}`}>
                <h2 id={`role-${role}`} className="mb-6 flex items-center gap-3 text-xl sm:text-2xl">
                  <span aria-hidden className="h-6 w-1 rounded-full bg-accent" />
                  {ROLE_HEADINGS[role]}
                </h2>
                <ul className={`grid gap-5 ${featured ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
                  {list.map((m) => (
                    <li key={m._key}>
                      <EditorCard member={m} featured={featured} className="h-full" />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        ) : (
          <EmptyState icon={Users} title="Editorial board coming soon">
            <p>The members of the editorial board will be listed here.</p>
          </EmptyState>
        )}
      </div>
    </>
  );
}
