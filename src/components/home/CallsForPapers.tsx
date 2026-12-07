import { CalendarDays, Megaphone } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { formatDate } from "@/lib/format";
import type { CallForPapersSummary } from "@/sanity/lib/types";

/** Active calls for papers across journals. Hidden when there are none. */
export function CallsForPapers({ calls }: { calls: CallForPapersSummary[] }) {
  if (!calls.length) return null;
  return (
    <section aria-labelledby="cfp-heading" className="pb-20 md:pb-24">
      <div className="container-page">
        <h2 id="cfp-heading" className="mb-6 flex items-center gap-3 text-xl sm:text-2xl">
          <Megaphone className="size-6 text-gold" aria-hidden /> Calls for Papers
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {calls.map((c) => (
            <li key={c._id}>
              <Link
                href={`/${c.slug}/call-for-papers`}
                style={{ "--cfp": c.accent || "var(--primary)" } as CSSProperties}
                className="block h-full rounded-(--radius-card) border-l-4 border-[var(--cfp)] bg-white p-6 shadow-(--shadow-soft) transition hover:shadow-(--shadow-lift)"
              >
                <span className="text-sm font-bold tracking-wide text-[var(--cfp)]">{c.shortTitle || c.title}</span>
                <span className="mt-2 block font-heading text-lg font-semibold text-ink">
                  {c.cfpTitle || "Call for papers now open"}
                </span>
                {c.deadline ? (
                  <span className="mt-3 flex items-center gap-2 text-sm text-muted">
                    <CalendarDays className="size-4" aria-hidden /> Deadline: {formatDate(c.deadline)}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
