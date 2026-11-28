import { fetchPublished } from "@/sanity/lib/live";
import {
  ARTICLE_PARAMS_QUERY,
  ARTICLE_PDF_QUERY,
  ARTICLE_QUERY,
  FOOTER_JOURNALS_QUERY,
  HOME_QUERY,
  ISSUE_PARAMS_QUERY,
  ISSUE_QUERY,
  JOURNAL_ARCHIVE_QUERY,
  JOURNAL_CHROME_QUERY,
  JOURNAL_CONTENT_QUERY,
  JOURNAL_HOME_QUERY,
  JOURNAL_SLUGS_QUERY,
  JOURNALS_DIRECTORY_QUERY,
  PAGE_QUERY,
  SEARCH_JOURNALS_QUERY,
  SEARCH_QUERY,
  SITE_SETTINGS_QUERY,
  SITEMAP_QUERY,
} from "@/sanity/lib/queries";

/** Placeholder param so Cache Components can validate routes before any content exists. */
export const PLACEHOLDER = "__placeholder__";

export const getSiteSettings = () => fetchPublished(SITE_SETTINGS_QUERY);
export const getHomeData = () => fetchPublished(HOME_QUERY);
export const getFooterJournals = async () => (await fetchPublished(FOOTER_JOURNALS_QUERY)) ?? [];

export async function getJournalStaticParams() {
  const rows = (await fetchPublished(JOURNAL_SLUGS_QUERY)) ?? [];
  return rows.length ? rows.map((r) => ({ journal: r.journal })) : [{ journal: PLACEHOLDER }];
}

export async function getIssueStaticParams() {
  const rows = (await fetchPublished(ISSUE_PARAMS_QUERY)) ?? [];
  return rows.length
    ? rows.map((r) => ({ journal: r.journal, issue: r.issue }))
    : [{ journal: PLACEHOLDER, issue: PLACEHOLDER }];
}

export const getJournalChrome = (journal: string) => fetchPublished(JOURNAL_CHROME_QUERY, { journal });
export const getJournalHome = (journal: string) => fetchPublished(JOURNAL_HOME_QUERY, { journal });
export const getJournalContent = (journal: string) => fetchPublished(JOURNAL_CONTENT_QUERY, { journal });
export const getJournalArchive = async (journal: string) =>
  (await fetchPublished(JOURNAL_ARCHIVE_QUERY, { journal })) ?? [];
export const getIssue = (journal: string, issue: string) => fetchPublished(ISSUE_QUERY, { journal, issue });
export const getJournalsDirectory = async () => (await fetchPublished(JOURNALS_DIRECTORY_QUERY)) ?? [];
export const getPage = (slug: string) => fetchPublished(PAGE_QUERY, { slug });
export const getSearchJournals = async () => (await fetchPublished(SEARCH_JOURNALS_QUERY)) ?? [];

export const SEARCH_PAGE_SIZE = 10;

export async function searchArticles(q: string, journal: string, page: number) {
  const terms = q
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8)
    .map((t) => `${t.replace(/[*"]/g, "")}*`);
  if (!terms.length) return { results: [], total: 0 };
  const start = (page - 1) * SEARCH_PAGE_SIZE;
  return fetchPublished(SEARCH_QUERY, { terms, journal, start, end: start + SEARCH_PAGE_SIZE });
}

export async function getArticleStaticParams() {
  const rows = (await fetchPublished(ARTICLE_PARAMS_QUERY)) ?? [];
  return rows.length
    ? rows.map((r) => ({ journal: r.journal, article: r.article }))
    : [{ journal: PLACEHOLDER, article: PLACEHOLDER }];
}

export const getArticle = (journal: string, article: string) => fetchPublished(ARTICLE_QUERY, { journal, article });
export const getArticlePdf = (journal: string, article: string) =>
  fetchPublished(ARTICLE_PDF_QUERY, { journal, article });
export const getSitemapData = () => fetchPublished(SITEMAP_QUERY);
