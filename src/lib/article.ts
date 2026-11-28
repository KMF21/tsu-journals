import type { Metadata } from "next";

import { toApa, toBibtex, toRis, type CitationInput } from "@/lib/citation";
import { licenseInfo } from "@/lib/licenses";
import { SITE, ogArticle, ogImages } from "@/lib/seo";
import { siteUrl } from "@/sanity/env";
import type { ArticleData, JournalChrome } from "@/sanity/lib/types";

export const articlePath = (journal: string, article: string) => `/${journal}/articles/${article}`;

/** Google Scholar expects YYYY/MM/DD. */
const scholarDate = (d?: string | null) => (d ? d.slice(0, 10).replace(/-/g, "/") : undefined);

export function citationInput(article: ArticleData, journal: JournalChrome): CitationInput {
  return {
    title: article.title,
    authors: (article.authors ?? []).map((a) => a.name ?? "").filter(Boolean),
    journalTitle: journal.title,
    journalShort: journal.shortTitle,
    volume: article.issue?.volume,
    issue: article.issue?.issueNumber,
    year: article.issue?.year,
    firstPage: article.firstPage,
    lastPage: article.lastPage,
    publishedDate: article.publishedDate,
    doi: article.doi,
    url: `${siteUrl}${articlePath(journal.slug, article.slug)}`,
    issn: journal.issnOnline || journal.issnPrint,
    publisher: journal.publisher || "Taraba State University, Jalingo",
    keywords: article.keywords,
    abstract: article.abstract,
  };
}

export function citations(article: ArticleData, journal: JournalChrome) {
  const input = citationInput(article, journal);
  const apa = toApa(input);
  return { apa: apa.text, apaParts: apa.parts, bibtex: toBibtex(input), ris: toRis(input) };
}

/**
 * Page metadata including Google Scholar (Highwire Press) and Dublin Core tags.
 * Repeated tags (authors, ISSNs, keywords) are emitted in order.
 */
export function articleMetadata(article: ArticleData, journal: JournalChrome): Metadata {
  const path = articlePath(journal.slug, article.slug);
  const url = `${siteUrl}${path}`;
  const authors = (article.authors ?? []).map((a) => a.name ?? "").filter(Boolean);
  const issns = [journal.issnPrint, journal.issnOnline].filter((x): x is string => Boolean(x) && x !== "0000-0000");
  const license = licenseInfo(article.licenseOverride || journal.license);
  const description = article.abstract ? article.abstract.slice(0, 300).replace(/\s+\S*$/, "") + "…" : undefined;

  const other: Record<string, string | number | (string | number)[]> = {
    citation_title: article.title,
    ...(authors.length ? { citation_author: authors } : {}),
    ...(article.publishedDate
      ? { citation_publication_date: scholarDate(article.publishedDate)!, citation_online_date: scholarDate(article.publishedDate)! }
      : {}),
    citation_journal_title: journal.title.replace(/^\[[^\]]+\]\s*/, ""),
    ...(journal.shortTitle ? { citation_journal_abbrev: journal.shortTitle } : {}),
    ...(issns.length ? { citation_issn: issns } : {}),
    ...(article.issue?.volume ? { citation_volume: article.issue.volume } : {}),
    ...(article.issue?.issueNumber ? { citation_issue: article.issue.issueNumber } : {}),
    ...(article.firstPage ? { citation_firstpage: article.firstPage } : {}),
    ...(article.lastPage ? { citation_lastpage: article.lastPage } : {}),
    citation_publisher: journal.publisher || "Taraba State University, Jalingo",
    citation_language: "en",
    ...(article.keywords?.length ? { citation_keywords: article.keywords.join("; ") } : {}),
    citation_abstract_html_url: url,
    ...(article.pdf?.url ? { citation_pdf_url: `${url}/pdf` } : {}),
    ...(article.doi ? { citation_doi: article.doi } : {}),
    // Dublin Core
    "DC.title": article.title,
    ...(authors.length ? { "DC.creator": authors } : {}),
    ...(article.publishedDate ? { "DC.date": article.publishedDate.slice(0, 10) } : {}),
    "DC.identifier": article.doi ? `doi:${article.doi}` : url,
    "DC.publisher": journal.publisher || "Taraba State University, Jalingo",
    "DC.rights": license.url,
    "DC.type": "Text.Serial.Journal",
    "DC.language": "en",
  };

  return {
    title: { absolute: `${article.title} | ${journal.shortTitle || journal.title}` },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      locale: SITE.locale,
      title: article.title,
      description,
      url: path,
      publishedTime: article.publishedDate ?? undefined,
      modifiedTime: article._updatedAt,
      authors,
      section: article.articleType ?? "Research Article",
      tags: article.keywords ?? undefined,
      images: ogImages([ogArticle(journal.slug, article.slug)], article.title),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: ogImages([ogArticle(journal.slug, article.slug)], article.title),
    },
    other,
  };
}

/** Schema.org ScholarlyArticle structured data. */
export function articleJsonLd(article: ArticleData, journal: JournalChrome) {
  const url = `${siteUrl}${articlePath(journal.slug, article.slug)}`;
  const license = licenseInfo(article.licenseOverride || journal.license);
  const issns = [journal.issnPrint, journal.issnOnline].filter((x) => x && x !== "0000-0000");
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: article.title.slice(0, 110),
    name: article.title,
    url,
    mainEntityOfPage: url,
    abstract: article.abstract ?? undefined,
    keywords: article.keywords?.join(", "),
    datePublished: article.publishedDate ?? undefined,
    dateModified: article._updatedAt,
    inLanguage: "en",
    isAccessibleForFree: true,
    license: license.url,
    author: (article.authors ?? []).map((a) => ({
      "@type": "Person",
      name: a.name,
      ...(a.affiliation ? { affiliation: { "@type": "Organization", name: a.affiliation } } : {}),
      ...(a.orcid ? { sameAs: `https://orcid.org/${a.orcid}` } : {}),
    })),
    ...(article.firstPage ? { pageStart: article.firstPage } : {}),
    ...(article.lastPage ? { pageEnd: article.lastPage } : {}),
    ...(article.doi ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: article.doi } } : {}),
    ...(article.pdf?.url ? { encoding: { "@type": "MediaObject", contentUrl: `${url}/pdf`, encodingFormat: "application/pdf" } } : {}),
    publisher: { "@type": "Organization", name: journal.publisher || "Taraba State University, Jalingo" },
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: article.issue?.issueNumber,
      datePublished: article.issue?.year ? String(article.issue.year) : undefined,
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: article.issue?.volume,
        isPartOf: {
          "@type": "Periodical",
          name: journal.title.replace(/^\[[^\]]+\]\s*/, ""),
          ...(issns.length ? { issn: issns } : {}),
          url: `${siteUrl}/${journal.slug}`,
        },
      },
    },
  };
}

export function formatBytes(bytes?: number | null) {
  if (!bytes) return "";
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes;
  let i = 0;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n.toFixed(n < 10 && i > 0 ? 1 : 0)} ${units[i]}`;
}
