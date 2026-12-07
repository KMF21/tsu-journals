import { ChevronDown, FileDown, Mail } from "lucide-react";
import Link from "next/link";

import { ABSTRACT_LIMITS, truncate } from "@/lib/format";
import type { ArticleListData } from "@/sanity/lib/types";

/** Table-of-contents row: title, authors, pages, type, abstract expander, PDF link. */
export function ArticleListItem({ article, journalSlug }: { article: ArticleListData; journalSlug: string }) {
  const href = `/${journalSlug}/articles/${article.slug}`;
  const pages =
    article.firstPage && article.lastPage
      ? `pp. ${article.firstPage}–${article.lastPage}`
      : article.firstPage
        ? `p. ${article.firstPage}`
        : null;

  return (
    <article className="border-b border-line py-6 last:border-b-0">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <span className="rounded-full bg-accent-tint px-3 py-1 text-accent">{article.articleType || "Research Article"}</span>
        <span className="rounded-full bg-gold-tint px-3 py-1 text-gold-ink">Open Access</span>
        {pages ? <span className="text-muted">{pages}</span> : null}
      </div>
      <h3 className="font-serif text-lg leading-snug font-semibold sm:text-xl">
        <Link href={href} className="hover:text-accent">
          {article.title}
        </Link>
      </h3>
      {article.authors?.length ? (
        <p className="mt-2 text-[0.95rem] text-body">
          {article.authors.map((a, i) => (
            <span key={`${a.name}-${i}`}>
              {i > 0 ? ", " : ""}
              {a.name}
              {a.isCorresponding ? <Mail className="ml-1 inline size-3.5 text-accent" aria-label="Corresponding author" /> : null}
            </span>
          ))}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {article.abstract ? (
          <details className="group/abs w-full order-last">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1 font-semibold text-accent [&::-webkit-details-marker]:hidden">
              Abstract
              <ChevronDown className="size-4 transition group-open/abs:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 rounded-xl bg-surface-alt p-4 font-serif leading-relaxed">
              {truncate(article.abstract, ABSTRACT_LIMITS.toc)}{" "}
              {article.abstract.length > ABSTRACT_LIMITS.toc ? (
                <Link href={href} className="font-sans text-sm font-semibold whitespace-nowrap text-accent hover:underline">
                  Read full abstract
                </Link>
              ) : null}
            </p>
          </details>
        ) : null}
        <Link href={href} className="font-semibold text-ink hover:text-accent">
          View article
        </Link>
        {article.pdfUrl ? (
          <a href={`${href}/pdf`} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-accent">
            <FileDown className="size-4" aria-hidden /> PDF
          </a>
        ) : null}
      </div>
    </article>
  );
}
