import { FileText, Search as SearchIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Suspense } from "react";

import { EmptyState } from "@/components/ui/EmptyState";
import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { ABSTRACT_LIMITS, formatAuthors, formatDate, truncate } from "@/lib/format";
import { SEARCH_PAGE_SIZE, getSearchJournals, searchArticles } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "Search Articles",
  description: "Search articles across all TSU Journals by title, author, keyword or abstract.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search" },
};

type SearchParams = Promise<{ q?: string | string[]; journal?: string | string[]; page?: string | string[] }>;

const first = (v?: string | string[]) => (Array.isArray(v) ? v[0] : v) ?? "";

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageTitleBand
        title="Search Articles"
        intro="Search across every TSU journal by title, author, keyword or abstract."
        crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <div className="container-page py-12">
        <Suspense fallback={<SearchSkeleton />}>
          <SearchResults searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

async function SearchResults({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const q = first(sp.q).slice(0, 120);
  const journal = first(sp.journal);
  const page = Math.max(1, Number.parseInt(first(sp.page) || "1", 10) || 1);

  const [journals, { results, total }] = await Promise.all([getSearchJournals(), searchArticles(q, journal, page)]);
  const pages = Math.ceil(total / SEARCH_PAGE_SIZE);
  const pageHref = (p: number) =>
    `/search?${new URLSearchParams({ q, ...(journal ? { journal } : {}), page: String(p) }).toString()}`;

  return (
    <>
      <form action="/search" role="search" className="mx-auto mb-10 flex max-w-3xl flex-col gap-3 rounded-(--radius-card) bg-white p-3 shadow-(--shadow-soft) sm:flex-row">
        <label htmlFor="q" className="sr-only">
          Search terms
        </label>
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-surface-alt px-4">
          <SearchIcon className="size-5 text-muted" aria-hidden />
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="e.g. taxation, audit quality, A. Bello"
            className="h-12 w-full bg-transparent text-ink outline-none placeholder:text-muted"
          />
        </div>
        <label htmlFor="journal" className="sr-only">
          Journal
        </label>
        <select
          id="journal"
          name="journal"
          defaultValue={journal}
          className="h-12 rounded-xl bg-surface-alt px-4 text-ink sm:w-52"
        >
          <option value="">All journals</option>
          {journals.map((j) => (
            <option key={j.slug} value={j.slug ?? ""}>
              {j.shortTitle || j.title}
            </option>
          ))}
        </select>
        <button type="submit" className="h-12 rounded-xl bg-primary px-7 font-semibold text-white hover:bg-primary-dark">
          Search
        </button>
      </form>

      {!q ? (
        <EmptyState icon={SearchIcon} title="Start a search" tone="platform">
          <p>Enter a title, author name, keyword or topic to find articles.</p>
        </EmptyState>
      ) : results.length === 0 ? (
        <EmptyState icon={FileText} title="No articles found" tone="platform">
          <p>Try different or fewer words, or search all journals.</p>
        </EmptyState>
      ) : (
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm text-muted" aria-live="polite">
            {total} {total === 1 ? "result" : "results"} for <span className="font-semibold text-ink">“{q}”</span>
          </p>
          <ul className="space-y-4">
            {results.map((r) => (
              <li
                key={r._id}
                style={{ "--res": r.journal?.accent || "var(--primary)" } as CSSProperties}
                className="rounded-(--radius-card) border-l-4 border-[var(--res)] bg-white p-6 shadow-(--shadow-soft)"
              >
                <p className="text-xs font-bold tracking-wider text-[var(--res)] uppercase">
                  {r.journal?.shortTitle || r.journal?.title}
                  {r.issue?.volume ? ` · Vol ${r.issue.volume}(${r.issue.issueNumber}) ${r.issue.year ?? ""}` : ""}
                </p>
                <h2 className="mt-1 font-serif text-lg leading-snug font-semibold sm:text-xl">
                  <Link href={`/${r.journal?.slug}/articles/${r.slug}`} className="hover:text-primary">
                    {r.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {formatAuthors(r.authors, 3)}
                  {r.publishedDate ? ` · ${formatDate(r.publishedDate)}` : ""}
                </p>
                {r.abstract ? <p className="mt-3 text-[0.95rem]">{truncate(r.abstract, ABSTRACT_LIMITS.search)}</p> : null}
              </li>
            ))}
          </ul>
          {pages > 1 ? (
            <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
              {Array.from({ length: Math.min(pages, 10) }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={pageHref(p)}
                  aria-current={p === page ? "page" : undefined}
                  className={`flex size-10 items-center justify-center rounded-full text-sm font-semibold ${
                    p === page ? "bg-primary text-white" : "bg-white text-ink shadow-(--shadow-soft) hover:text-primary"
                  }`}
                >
                  {p}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>
      )}
    </>
  );
}

function SearchSkeleton() {
  return (
    <div className="mx-auto max-w-3xl animate-pulse space-y-4">
      <div className="h-18 rounded-(--radius-card) bg-white" />
      <div className="h-28 rounded-(--radius-card) bg-white" />
      <div className="h-28 rounded-(--radius-card) bg-white" />
    </div>
  );
}
