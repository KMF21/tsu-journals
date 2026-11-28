/**
 * App-facing aliases over Sanity TypeGen output (src/sanity/types.ts).
 * Regenerate with `pnpm typegen` after changing schemas or queries.
 */
import type { SanityImageSource } from "@sanity/image-url";

import type {
  FOOTER_JOURNALS_QUERY_RESULT,
  HOME_QUERY_RESULT,
  SITE_SETTINGS_QUERY_RESULT,
} from "@/sanity/types";

export type SanityImageWithAlt = (SanityImageSource & { alt?: string | null }) | null;

export type SiteSettings = NonNullable<SITE_SETTINGS_QUERY_RESULT>;
export type HomeData = HOME_QUERY_RESULT;
export type JournalSummary = HomeData["journals"][number];
export type ArticleSummary = HomeData["latestArticles"][number];
export type CallForPapersSummary = HomeData["callsForPapers"][number];
export type FooterJournal = FOOTER_JOURNALS_QUERY_RESULT[number];
