/**
 * App-facing aliases over Sanity TypeGen output (src/sanity/types.ts).
 * Regenerate with `pnpm typegen` after changing schemas or queries.
 */
import type { SanityImageSource } from "@sanity/image-url";

import type {
  ARTICLE_QUERY_RESULT,
  FOOTER_JOURNALS_QUERY_RESULT,
  HOME_QUERY_RESULT,
  ISSUE_QUERY_RESULT,
  JOURNAL_ARCHIVE_QUERY_RESULT,
  JOURNAL_CHROME_QUERY_RESULT,
  JOURNAL_CONTENT_QUERY_RESULT,
  JOURNAL_HOME_QUERY_RESULT,
  JOURNALS_DIRECTORY_QUERY_RESULT,
  SEARCH_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
} from "@/sanity/types";

export type SanityImageWithAlt = (SanityImageSource & { alt?: string | null }) | null;

export type SiteSettings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;
export type HomeData = HOME_QUERY_RESULT;
export type JournalSummary = HomeData["journals"][number];
export type ArticleSummary = HomeData["latestArticles"][number];
export type CallForPapersSummary = HomeData["callsForPapers"][number];
export type FooterJournal = FOOTER_JOURNALS_QUERY_RESULT[number];

export type JournalChrome = Omit<NonNullable<JOURNAL_CHROME_QUERY_RESULT>, "slug"> & { slug: string };
export type JournalHome = NonNullable<JOURNAL_HOME_QUERY_RESULT>;
export type JournalContent = NonNullable<JOURNAL_CONTENT_QUERY_RESULT>;
export type IssueCardData = JOURNAL_ARCHIVE_QUERY_RESULT[number];
export type IssueData = NonNullable<ISSUE_QUERY_RESULT>;
export type ArticleListData = IssueData["articles"][number];
export type BoardMemberData = NonNullable<JournalContent["editorialBoard"]>[number];
export type DirectoryJournal = JOURNALS_DIRECTORY_QUERY_RESULT[number];
export type SearchResult = SEARCH_QUERY_RESULT["results"][number];
export type ArticleData = Omit<NonNullable<ARTICLE_QUERY_RESULT>, "slug"> & { slug: string };
