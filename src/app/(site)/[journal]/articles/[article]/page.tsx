import { CalendarDays, ChevronRight, Download, ExternalLink, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";

import { CitationBox } from "@/components/article/CitationBox";
import { CopyLinkButton } from "@/components/article/CopyLinkButton";
import { ExpandableText } from "@/components/article/ExpandableText";
import { JsonLd } from "@/components/seo/JsonLd";
import { issueLabel } from "@/components/journal/IssueCard";
import { SocialIcon } from "@/components/site/SocialIcon";
import { articleJsonLd, articleMetadata, articlePath, citations, formatBytes } from "@/lib/article";
import { formatAuthors, formatDate } from "@/lib/format";
import { requireJournal } from "@/lib/journal";
import { licenseInfo } from "@/lib/licenses";
import { siteUrl } from "@/sanity/env";
import { PLACEHOLDER, getArticle, getArticleStaticParams, getJournalChrome } from "@/sanity/lib/data";

type ArticleParams = Promise<{ journal: string; article: string }>;

export const generateStaticParams = getArticleStaticParams;

export async function generateMetadata({ params }: { params: ArticleParams }) {
  const { journal, article } = await params;
  if (journal === PLACEHOLDER) return {};
  const [chrome, data] = await Promise.all([getJournalChrome(journal), getArticle(journal, article)]);
  if (!chrome || !data) return {};
  return articleMetadata({ ...data, slug: article }, { ...chrome, slug: journal });
}

function OrcidLink({ orcid }: { orcid: string }) {
  return (
    <a
      href={`https://orcid.org/${orcid}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="ORCID profile"
      className="ml-1 inline-flex align-middle"
    >
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
        <circle cx="12" cy="12" r="12" fill="#A6CE39" />
        <path
          fill="#fff"
          d="M8.2 17.4H6.8V7.6h1.4v9.8Zm-.7-11.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm3.2 1.4h3.7c3.5 0 5 2.5 5 4.9 0 2.6-2 4.9-5 4.9h-3.7V7.6Zm1.4 8.5h2.2c3.2 0 3.9-2.4 3.9-3.6 0-2-1.3-3.6-3.9-3.6h-2.2v7.2Z"
        />
      </svg>
    </a>
  );
}

export default async function ArticlePage({ params }: { params: ArticleParams }) {
  const journal = await requireJournal(params);
  const { article: articleSlug } = await params;
  const data = await getArticle(journal.slug, articleSlug);
  if (!data) notFound();
  const article = { ...data, slug: articleSlug };

  const path = articlePath(journal.slug, article.slug);
  const url = `${siteUrl}${path}`;
  const license = licenseInfo(article.licenseOverride || journal.license);
  const cite = citations(article, journal);
  const authors = article.authors ?? [];
  const affiliations = [...new Set(authors.map((a) => a.affiliation).filter((x): x is string => Boolean(x)))];
  const affIndex = (aff?: string | null) => (aff ? affiliations.indexOf(aff) + 1 : 0);
  const corresponding = authors.find((a) => a.isCorresponding);
  const issue = article.issue;
  const pages =
    article.firstPage && article.lastPage ? `${article.firstPage}–${article.lastPage}` : article.firstPage ? String(article.firstPage) : null;
  const shareText = encodeURIComponent(article.title);
  const shareUrl = encodeURIComponent(url);

  return (
    <>
      <JsonLd data={articleJsonLd(article, journal)} />

      {/* ---------------------------------------------------------- Article header */}
      <header className="bg-white">
        <div className="container-page py-10 md:py-12">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
              <li>
                <Link href={`/${journal.slug}`} className="text-accent hover:underline">
                  {journal.shortTitle || journal.title}
                </Link>
              </li>
              {issue?.slug ? (
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5 text-muted" aria-hidden />
                  <Link href={`/${journal.slug}/issues/${issue.slug}`} className="text-accent hover:underline">
                    {issueLabel(issue)}
                  </Link>
                </li>
              ) : null}
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-muted" aria-hidden />
                <span aria-current="page" className="text-ink">
                  Article
                </span>
              </li>
            </ol>
          </nav>

          <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold md:mb-4">
            <span className="rounded-full bg-accent-tint px-3 py-1.5 text-accent">{article.articleType || "Research Article"}</span>
            <span className="rounded-full bg-gold-tint px-3 py-1.5 text-gold-ink">Open Access</span>
            <a
              href={license.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-surface-alt px-3 py-1.5 text-ink hover:text-accent"
            >
              {license.short}
            </a>
          </div>

          <h1 className="max-w-4xl font-serif text-[1.4rem] leading-snug font-semibold sm:text-3xl sm:leading-tight md:text-[2.5rem]">{article.title}</h1>

          {authors.length ? (
            <p className="mt-4 max-w-4xl text-base [overflow-wrap:anywhere] text-ink md:mt-5 md:text-lg">
              {authors.map((a, i) => (
                <Fragment key={a._key}>
                  <span className="whitespace-nowrap">
                    {a.name}
                    {affiliations.length > 1 && affIndex(a.affiliation) ? <sup className="ml-0.5 text-accent">{affIndex(a.affiliation)}</sup> : null}
                    {a.isCorresponding ? <Mail className="ml-1 inline size-4 align-[-2px] text-accent" aria-label="Corresponding author" /> : null}
                    {a.orcid ? <OrcidLink orcid={a.orcid} /> : null}
                  </span>
                  {i < authors.length - 1 ? ", " : ""}
                </Fragment>
              ))}
            </p>
          ) : null}
          {affiliations.length ? (
            <ol className="mt-3 space-y-1 text-sm [overflow-wrap:anywhere] text-muted">
              {affiliations.map((aff, i) => (
                <li key={aff}>
                  {affiliations.length > 1 ? <sup className="mr-1 text-accent">{i + 1}</sup> : null}
                  {aff}
                </li>
              ))}
            </ol>
          ) : null}
          {corresponding?.email ? (
            <p className="mt-2 text-sm [overflow-wrap:anywhere] text-muted">
              <Mail className="mr-1 inline size-3.5 align-[-2px]" aria-hidden />
              Correspondence:{" "}
              <a href={`mailto:${corresponding.email}`} className="text-accent hover:underline">
                {corresponding.email}
              </a>
            </p>
          ) : null}

          <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm md:mt-6">
            <div className="flex gap-1.5">
              <dt className="text-muted">Journal:</dt>
              <dd className="font-medium text-ink">{journal.title}</dd>
            </div>
            {issue ? (
              <div className="flex gap-1.5">
                <dt className="text-muted">Issue:</dt>
                <dd className="font-medium text-ink">
                  {issueLabel(issue)} ({issue.year})
                </dd>
              </div>
            ) : null}
            {pages ? (
              <div className="flex gap-1.5">
                <dt className="text-muted">Pages:</dt>
                <dd className="font-medium text-ink">{pages}</dd>
              </div>
            ) : null}
            {article.publishedDate ? (
              <div className="flex gap-1.5">
                <dt className="text-muted">Published:</dt>
                <dd className="font-medium text-ink">{formatDate(article.publishedDate)}</dd>
              </div>
            ) : null}
            {article.doi ? (
              <div className="flex gap-1.5">
                <dt className="text-muted">DOI:</dt>
                <dd>
                  <a href={`https://doi.org/${article.doi}`} className="font-medium text-accent hover:underline">
                    https://doi.org/{article.doi}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          {article.pdf?.url ? (
            <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
              <a
                href={`${path}/pdf`}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold sm:px-7 sm:py-3 text-accent-fg shadow-(--shadow-soft) transition hover:-translate-y-0.5 hover:bg-accent-strong"
              >
                <FileText className="size-5" aria-hidden /> View PDF
              </a>
              <a
                href={`${path}/pdf?download=1`}
                className="inline-flex items-center gap-2 rounded-full border-2 border-accent px-5 py-2 font-semibold sm:px-7 sm:py-2.5 text-accent transition hover:bg-accent hover:text-accent-fg"
              >
                <Download className="size-5" aria-hidden /> Download PDF
                {article.pdf.size ? <span className="text-sm font-normal">({formatBytes(article.pdf.size)})</span> : null}
              </a>
            </div>
          ) : null}
        </div>
      </header>

      {/* ---------------------------------------------------------- Body */}
      <div className="container-page grid gap-6 py-8 md:gap-8 md:py-12 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-6">
          {article.abstract ? (
            <section aria-labelledby="abstract-heading" className="rounded-(--radius-card) bg-white p-5 shadow-(--shadow-soft) md:p-8">
              <h2 id="abstract-heading" className="mb-4 text-xl">
                Abstract
              </h2>
              <ExpandableText text={article.abstract} />
              {article.keywords?.length ? (
                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="mb-3 text-sm font-semibold tracking-wider text-muted uppercase">Keywords</h3>
                  <ul className="flex flex-wrap gap-2">
                    {article.keywords.map((k) => (
                      <li key={k}>
                        <Link
                          href={`/search?${new URLSearchParams({ q: k, journal: journal.slug }).toString()}`}
                          className="inline-block rounded-full border border-line px-3.5 py-1.5 text-sm text-ink transition hover:border-accent hover:bg-accent-tint hover:text-accent"
                        >
                          {k}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ) : null}

          <CitationBox {...cite} fileBase={`${journal.slug}-${article.slug}`.slice(0, 80)} />

          {article.funding || article.conflictOfInterest || article.acknowledgements ? (
            <section aria-labelledby="decl-heading" className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft) md:p-8">
              <h2 id="decl-heading" className="mb-4 text-xl">
                Declarations
              </h2>
              <dl className="space-y-4">
                {article.funding ? (
                  <div>
                    <dt className="font-semibold text-ink">Funding</dt>
                    <dd className="mt-1">{article.funding}</dd>
                  </div>
                ) : null}
                {article.conflictOfInterest ? (
                  <div>
                    <dt className="font-semibold text-ink">Conflict of interest</dt>
                    <dd className="mt-1">{article.conflictOfInterest}</dd>
                  </div>
                ) : null}
                {article.acknowledgements ? (
                  <div>
                    <dt className="font-semibold text-ink">Acknowledgements</dt>
                    <dd className="mt-1">{article.acknowledgements}</dd>
                  </div>
                ) : null}
              </dl>
            </section>
          ) : null}

          {article.references?.length ? (
            <section className="rounded-(--radius-card) bg-white shadow-(--shadow-soft)">
              <details className="group/refs">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-6 md:px-8 [&::-webkit-details-marker]:hidden">
                  <h2 className="text-xl">References ({article.references.length})</h2>
                  <span className="text-sm font-semibold text-accent group-open/refs:hidden">Show</span>
                  <span className="hidden text-sm font-semibold text-accent group-open/refs:inline">Hide</span>
                </summary>
                <ol className="list-decimal space-y-3 px-6 pb-8 pl-12 font-serif text-[0.98rem] leading-relaxed md:px-8 md:pl-14">
                  {article.references.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </details>
            </section>
          ) : null}

          <section className="rounded-(--radius-card) border-l-4 border-accent bg-white p-6 shadow-(--shadow-soft) md:p-8">
            <h2 className="mb-2 text-lg">Licence</h2>
            <p className="text-[0.95rem] leading-relaxed">
              This article is published open access under the{" "}
              <a href={license.url} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
                {license.name}
              </a>
              . You may share and adapt it, provided the original work is properly cited.
            </p>
          </section>
        </div>

        {/* ---------------------------------------------------------- Sidebar */}
        <aside className="space-y-6">
          <section className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
            <h2 className="mb-4 flex items-center gap-3 text-lg">
              <span aria-hidden className="h-5 w-1 rounded-full bg-accent" /> Article history
            </h2>
            <ol className="space-y-3 text-sm">
              {[
                ["Received", article.receivedDate],
                ["Accepted", article.acceptedDate],
                ["Published", article.publishedDate],
              ]
                .filter(([, d]) => d)
                .map(([label, d]) => (
                  <li key={label} className="flex items-center gap-3">
                    <CalendarDays className="size-4 shrink-0 text-accent" aria-hidden />
                    <span className="w-20 text-muted">{label}</span>
                    <span className="font-medium text-ink">{formatDate(d)}</span>
                  </li>
                ))}
            </ol>
          </section>

          <section className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
            <h2 className="mb-4 text-lg">Share</h2>
            <div className="flex flex-wrap gap-2">
              {[
                { platform: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
                { platform: "X", href: `https://x.com/intent/post?text=${shareText}&url=${shareUrl}` },
                { platform: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
              ].map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share on ${s.platform}`}
                  className="flex size-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent"
                >
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="flex h-10 items-center justify-center rounded-full border border-line px-3 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:?subject=${shareText}&body=${shareUrl}`}
                aria-label="Share by email"
                className="flex size-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent"
              >
                <Mail className="size-4" aria-hidden />
              </a>
              <CopyLinkButton url={url} />
            </div>
          </section>

          {article.related?.length ? (
            <section className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
              <h2 className="mb-2 text-lg">More from this issue</h2>
              <ul className="divide-y divide-line">
                {article.related.map((r) => (
                  <li key={r._id} className="py-3">
                    <Link href={articlePath(journal.slug, r.slug ?? "")} className="font-serif font-semibold leading-snug text-ink hover:text-accent">
                      {r.title}
                    </Link>
                    <p className="mt-1 text-xs text-muted">{formatAuthors(r.authors)}</p>
                  </li>
                ))}
              </ul>
              {issue?.slug ? (
                <Link
                  href={`/${journal.slug}/issues/${issue.slug}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Full issue <ExternalLink className="size-3.5" aria-hidden />
                </Link>
              ) : null}
            </section>
          ) : null}
        </aside>
      </div>
    </>
  );
}
