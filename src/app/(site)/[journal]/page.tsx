import { ArrowRight, BookOpenText, CalendarDays, FileText, Megaphone, Send } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ArticleListItem } from "@/components/journal/ArticleListItem";
import { EditorCard } from "@/components/journal/EditorCard";
import { IssueCard, issueLabel } from "@/components/journal/IssueCard";
import { JournalCover } from "@/components/journal/JournalCover";
import { JournalInfoPanel } from "@/components/journal/JournalInfoPanel";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/format";
import { journalMetadata, requireJournal, type JournalParams } from "@/lib/journal";
import { licenseInfo } from "@/lib/licenses";
import { journalJsonLd } from "@/lib/seo";
import { siteUrl } from "@/sanity/env";
import { getJournalHome } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";

export async function generateMetadata({ params }: { params: JournalParams }) {
  return journalMetadata(params);
}

export default async function JournalHomePage({ params }: { params: JournalParams }) {
  const journal = await requireJournal(params);
  const home = await getJournalHome(journal.slug);
  const current = home?.currentIssue ?? null;
  const base = `/${journal.slug}`;
  const license = licenseInfo(journal.license);

  return (
    <>
      <JsonLd data={journalJsonLd(siteUrl, journal)} />
      {/* ---------------------------------------------------------- Banner */}
      <section className="relative isolate overflow-hidden bg-white">
        {home?.bannerImage ? (
          <>
            <Image
              src={urlFor(home.bannerImage).width(1920).height(700).fit("crop").url()}
              alt=""
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-white/90" />
          </>
        ) : (
          <>
            <span aria-hidden className="absolute -top-28 right-[10%] -z-10 size-96 rounded-full bg-accent-tint" />
            <span aria-hidden className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-accent-tint/70" />
          </>
        )}
        <div className="container-page grid items-center gap-10 py-12 md:grid-cols-[220px_1fr] md:py-16 lg:grid-cols-[250px_1fr] lg:gap-14">
          <JournalCover
            image={journal.coverImage}
            title={journal.title}
            shortTitle={journal.shortTitle}
            className="mx-auto w-48 md:w-full"
            priority
          />
          <div>
            {journal.tagline ? (
              <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-accent uppercase">{journal.tagline}</p>
            ) : null}
            <h1 className="text-[1.7rem] leading-tight sm:text-3xl md:text-[2.6rem]">{journal.title}</h1>
            {journal.description ? (
              <p className="mt-4 max-w-2xl font-serif text-base leading-relaxed sm:text-lg">{journal.description}</p>
            ) : null}
            <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
              {journal.issnPrint ? (
                <li className="rounded-full bg-accent-tint px-3 py-1.5 text-accent">ISSN {journal.issnPrint} (Print)</li>
              ) : null}
              {journal.issnOnline ? (
                <li className="rounded-full bg-accent-tint px-3 py-1.5 text-accent">ISSN {journal.issnOnline} (Online)</li>
              ) : null}
              {journal.publicationFrequency ? (
                <li className="rounded-full bg-surface-alt px-3 py-1.5 text-ink">{journal.publicationFrequency}</li>
              ) : null}
              <li className="rounded-full bg-gold-tint px-3 py-1.5 text-gold-ink">Open Access · {license.short}</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {current ? (
                <ButtonLink href={`${base}/issues/${current.slug}`} variant="accent">
                  <BookOpenText className="size-4" aria-hidden /> Current Issue
                </ButtonLink>
              ) : null}
              <ButtonLink href={`${base}/submit`} variant={current ? "accent-outline" : "accent"}>
                <Send className="size-4" aria-hidden /> Submit Manuscript
              </ButtonLink>
              <ButtonLink href={`${base}/author-guidelines`} variant="accent-outline">
                Author Guidelines
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Body */}
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1fr_340px] lg:py-16">
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="current-heading">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-accent uppercase">Current issue</p>
                <h2 id="current-heading" className="mt-1 text-xl sm:text-2xl md:text-3xl">
                  {current ? issueLabel(current) : "First issue coming soon"}
                </h2>
                {current ? (
                  <p className="mt-1 text-sm text-muted">
                    {[current.period, current.year].filter(Boolean).join(" ")}
                    {current.publishedAt ? ` · Published ${formatDate(current.publishedAt)}` : ""}
                  </p>
                ) : null}
              </div>
              {current ? (
                <Link
                  href={`${base}/issues/${current.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Full table of contents <ArrowRight className="size-4" aria-hidden />
                </Link>
              ) : null}
            </div>

            {current?.articles?.length ? (
              <div className="rounded-(--radius-card) bg-white px-6 shadow-(--shadow-soft) md:px-8">
                {current.articles.map((a) => (
                  <ArticleListItem key={a._id} article={a} journalSlug={journal.slug} />
                ))}
              </div>
            ) : (
              <EmptyState icon={FileText} title={current ? "Articles are being added" : "No issues published yet"}>
                <p>
                  {current
                    ? "Articles in this issue will appear here shortly."
                    : "The first issue of this journal is being prepared. Authors are welcome to submit manuscripts now."}
                </p>
              </EmptyState>
            )}
          </section>

          {home?.recentIssues?.length ? (
            <section aria-labelledby="recent-heading">
              <div className="mb-6 flex items-end justify-between gap-3">
                <h2 id="recent-heading" className="text-xl sm:text-2xl">
                  Recent issues
                </h2>
                <Link href={`${base}/archive`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                  Full archive <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                {home.recentIssues.map((issue) => (
                  <IssueCard key={issue._id} issue={issue} journal={journal} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6 lg:self-start">
          {home?.callForPapers?.isActive ? (
            <Link
              href={`${base}/call-for-papers`}
              className="block rounded-(--radius-card) bg-accent p-6 text-accent-fg shadow-(--shadow-soft) transition hover:-translate-y-0.5"
            >
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase opacity-90">
                <Megaphone className="size-4" aria-hidden /> Call for papers
              </p>
              <p className="mt-2 font-heading text-xl font-bold">{home.callForPapers.title || "Submissions now open"}</p>
              {home.callForPapers.deadline ? (
                <p className="mt-3 flex items-center gap-2 text-sm opacity-90">
                  <CalendarDays className="size-4" aria-hidden /> Deadline: {formatDate(home.callForPapers.deadline)}
                </p>
              ) : null}
            </Link>
          ) : null}

          {home?.editorInChief?.name ? (
            <EditorCard
              member={{ ...home.editorInChief, _key: "eic", role: "Editor-in-Chief", country: null, orcid: null, bio: null, email: null }}
            />
          ) : null}

          <JournalInfoPanel journal={journal} />
        </aside>
      </div>
    </>
  );
}
