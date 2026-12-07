import { FileText } from "lucide-react";
import { notFound } from "next/navigation";

import { ArticleListItem } from "@/components/journal/ArticleListItem";
import { issueLabel } from "@/components/journal/IssueCard";
import { JournalCover } from "@/components/journal/JournalCover";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { RichText } from "@/components/ui/RichText";
import { formatDate } from "@/lib/format";
import { requireJournal } from "@/lib/journal";
import { cleanTitle, ogJournal, pageMeta } from "@/lib/seo";
import { PLACEHOLDER, getIssue, getIssueStaticParams, getJournalChrome } from "@/sanity/lib/data";

type IssueParams = Promise<{ journal: string; issue: string }>;

export const generateStaticParams = getIssueStaticParams;

export async function generateMetadata({ params }: { params: IssueParams }) {
  const { journal, issue } = await params;
  if (journal === PLACEHOLDER) return {};
  const [chrome, data] = await Promise.all([getJournalChrome(journal), getIssue(journal, issue)]);
  if (!chrome || !data) return {};
  const name = cleanTitle(chrome.title);
  return pageMeta({
    title: `${issueLabel(data)} (${data.year}) | ${chrome.shortTitle || name}`,
    description: `Table of contents for ${name}, ${issueLabel(data)} (${[data.period, data.year].filter(Boolean).join(" ")}): ${data.articleCount} open-access ${data.articleCount === 1 ? "article" : "articles"}.`,
    path: `/${journal}/issues/${issue}`,
    images: [ogJournal(journal)],
  });
}

export default async function IssuePage({ params }: { params: IssueParams }) {
  const journal = await requireJournal(params);
  const { issue: issueSlug } = await params;
  const issue = await getIssue(journal.slug, issueSlug);
  if (!issue) notFound();

  const label = issueLabel(issue);

  return (
    <>
      <PageTitleBand
        tone="journal"
        title={issue.isSpecialIssue && issue.title ? issue.title : label}
        crumbs={[
          { label: journal.shortTitle || journal.title, href: `/${journal.slug}` },
          { label: "Archive", href: `/${journal.slug}/archive` },
          { label },
        ]}
      />
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4">
          <JournalCover
            image={issue.coverImage ?? journal.coverImage}
            title={journal.title}
            shortTitle={journal.shortTitle}
            caption={label}
            className="mx-auto w-44 lg:w-full"
            priority
          />
          <dl className="rounded-(--radius-card) bg-white p-5 text-sm shadow-(--shadow-soft)">
            <div className="flex justify-between gap-3 py-1.5">
              <dt className="text-muted">Volume</dt>
              <dd className="font-semibold text-ink">{issue.volume}</dd>
            </div>
            <div className="flex justify-between gap-3 py-1.5">
              <dt className="text-muted">{issue.isSpecialIssue ? "Special issue" : "Issue"}</dt>
              <dd className="font-semibold text-ink">{issue.issueNumber}</dd>
            </div>
            <div className="flex justify-between gap-3 py-1.5">
              <dt className="text-muted">Year</dt>
              <dd className="font-semibold text-ink">{[issue.period, issue.year].filter(Boolean).join(" ")}</dd>
            </div>
            {issue.publishedAt ? (
              <div className="flex justify-between gap-3 py-1.5">
                <dt className="text-muted">Published</dt>
                <dd className="font-semibold text-ink">{formatDate(issue.publishedAt)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-3 py-1.5">
              <dt className="text-muted">Articles</dt>
              <dd className="font-semibold text-ink">{issue.articleCount}</dd>
            </div>
          </dl>
        </aside>

        <div className="min-w-0 space-y-8">
          {issue.editorialNote?.length ? (
            <section className="rounded-(--radius-card) border-l-4 border-accent bg-white p-7 shadow-(--shadow-soft)">
              <h2 className="mb-3 text-xl">Editorial note</h2>
              <RichText value={issue.editorialNote} />
            </section>
          ) : null}

          <section aria-labelledby="toc-heading">
            <h2 id="toc-heading" className="mb-4 text-xl sm:text-2xl">
              Table of contents
            </h2>
            {issue.articles?.length ? (
              <div className="rounded-(--radius-card) bg-white px-6 shadow-(--shadow-soft) md:px-8">
                {issue.articles.map((a) => (
                  <ArticleListItem key={a._id} article={a} journalSlug={journal.slug} />
                ))}
              </div>
            ) : (
              <EmptyState icon={FileText} title="Articles are being added">
                <p>The articles in this issue will appear here shortly.</p>
              </EmptyState>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
