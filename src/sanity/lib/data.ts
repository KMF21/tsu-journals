import { fetchPublished } from "@/sanity/lib/live";
import { FOOTER_JOURNALS_QUERY, HOME_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { FooterJournal, HomeData, SiteSettings } from "@/sanity/lib/types";

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return (await fetchPublished(SITE_SETTINGS_QUERY)) as SiteSettings | null;
}

export async function getHomeData(): Promise<HomeData> {
  return (await fetchPublished(HOME_QUERY)) as HomeData;
}

export async function getFooterJournals(): Promise<FooterJournal[]> {
  return ((await fetchPublished(FOOTER_JOURNALS_QUERY)) as FooterJournal[] | null) ?? [];
}
