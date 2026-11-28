import { notFound } from "next/navigation";
import { connection } from "next/server";

import { PLACEHOLDER, getJournalChrome } from "@/sanity/lib/data";

export type JournalParams = Promise<{ journal: string }>;

/** Resolve the journal for a route, or render the 404 page. */
export async function requireJournal(params: JournalParams) {
  const { journal } = await params;
  if (journal === PLACEHOLDER) {
    // Build-time placeholder (used only while no journals exist). Deferring to
    // request time keeps child routes' metadata valid under Cache Components.
    await connection();
    notFound();
  }
  const chrome = await getJournalChrome(journal);
  if (!chrome) notFound();
  return { ...chrome, slug: journal };
}

/** Shared metadata builder for pages inside a journal. */
export async function journalMetadata(params: JournalParams, page?: string, description?: string | null) {
  const { journal } = await params;
  if (journal === PLACEHOLDER) return {};
  const chrome = await getJournalChrome(journal);
  if (!chrome) return {};
  const name = chrome.shortTitle ? `${chrome.title} (${chrome.shortTitle})` : chrome.title;
  return {
    title: page ? `${page} | ${name}` : chrome.seo?.metaTitle || name,
    description: description || chrome.seo?.metaDescription || chrome.description || undefined,
    alternates: { canonical: page ? undefined : `/${chrome.slug}` },
  };
}
