import Link from "next/link";

import { formatDate } from "@/lib/format";
import type { IssueCardData, JournalChrome } from "@/sanity/lib/types";

import { JournalCover } from "./JournalCover";

export function issueLabel(issue: Pick<IssueCardData, "volume" | "issueNumber" | "isSpecialIssue">) {
  return `Vol. ${issue.volume ?? "?"}, ${issue.isSpecialIssue ? "Special Issue" : "Issue"} ${issue.issueNumber ?? "?"}`;
}

export function IssueCard({ issue, journal }: { issue: IssueCardData; journal: JournalChrome }) {
  return (
    <Link
      href={`/${journal.slug}/issues/${issue.slug}`}
      className="group block rounded-(--radius-card) bg-white p-4 shadow-(--shadow-soft) transition hover:-translate-y-1 hover:shadow-(--shadow-lift)"
    >
      <JournalCover
        image={issue.coverImage ?? journal.coverImage}
        title={journal.title}
        shortTitle={journal.shortTitle}
        caption={issueLabel(issue)}
        sizes="(min-width: 1024px) 220px, 45vw"
      />
      <div className="mt-4 px-1">
        <p className="font-heading font-semibold text-ink group-hover:text-accent">
          {issue.isSpecialIssue && issue.title ? issue.title : issueLabel(issue)}
        </p>
        <p className="mt-1 text-sm text-muted">
          {[issue.period, issue.year].filter(Boolean).join(" ")}
          {issue.publishedAt ? ` · ${formatDate(issue.publishedAt)}` : ""}
        </p>
        <p className="mt-1 text-xs font-medium text-accent">
          {issue.articleCount} {issue.articleCount === 1 ? "article" : "articles"}
        </p>
      </div>
    </Link>
  );
}
