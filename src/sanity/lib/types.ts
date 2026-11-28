/**
 * Hand-written result types for the current queries.
 * Replaced by Sanity TypeGen output (src/sanity/types.ts) in Milestone 2.
 */
import type { SanityImageSource } from "@sanity/image-url";

export type SanityImageWithAlt = (SanityImageSource & { alt?: string | null }) | null;

export interface Cta {
  label?: string | null;
  href?: string | null;
}

export interface SiteSettings {
  platformName?: string | null;
  tagline?: string | null;
  universityName?: string | null;
  universityUrl?: string | null;
  universityLogo?: SanityImageWithAlt;
  announcement?: { text?: string | null; href?: string | null } | null;
  hero?: {
    eyebrow?: string | null;
    headline?: string | null;
    subheadline?: string | null;
    image?: SanityImageWithAlt;
    primaryCta?: Cta | null;
    secondaryCta?: Cta | null;
  } | null;
  whyPublish?: { _key: string; icon?: string | null; title?: string | null; text?: string | null }[] | null;
  contact?: {
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    officeHours?: string | null;
    mapEmbedUrl?: string | null;
  } | null;
  social?: { _key: string; platform?: string | null; url?: string | null }[] | null;
  footerText?: string | null;
}

export interface JournalSummary {
  _id: string;
  title: string;
  shortTitle?: string | null;
  slug: string;
  department?: string | null;
  accent?: string | null;
  logo?: SanityImageWithAlt;
  issueCount: number;
  articleCount: number;
}

export interface ArticleSummary {
  _id: string;
  title: string;
  slug: string;
  articleType?: string | null;
  abstract?: string | null;
  publishedDate?: string | null;
  authors?: string[] | null;
  journal?: { title: string; shortTitle?: string | null; slug: string; accent?: string | null } | null;
  issue?: { volume?: number | null; issueNumber?: number | null; year?: number | null } | null;
}

export interface CallForPapersSummary {
  _id: string;
  title: string;
  shortTitle?: string | null;
  slug: string;
  accent?: string | null;
  cfpTitle?: string | null;
  deadline?: string | null;
}

export interface HomeData {
  stats: { journals: number; issues: number; articles: number };
  journals: JournalSummary[];
  latestArticles: ArticleSummary[];
  callsForPapers: CallForPapersSummary[];
}

export interface FooterJournal {
  _id: string;
  title: string;
  shortTitle?: string | null;
  slug: string;
}
