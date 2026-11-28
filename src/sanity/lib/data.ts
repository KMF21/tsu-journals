import { fetchPublished } from "@/sanity/lib/live";
import { FOOTER_JOURNALS_QUERY, HOME_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export async function getSiteSettings() {
  return fetchPublished(SITE_SETTINGS_QUERY);
}

export async function getHomeData() {
  return fetchPublished(HOME_QUERY);
}

export async function getFooterJournals() {
  return (await fetchPublished(FOOTER_JOURNALS_QUERY)) ?? [];
}
