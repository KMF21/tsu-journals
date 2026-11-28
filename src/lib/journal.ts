import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { cleanTitle, ogJournal, pageMeta } from "@/lib/seo";
import { PLACEHOLDER, getJournalChrome } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";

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

const PAGE_DESCRIPTIONS: Record<string, (name: string) => string> = {
  about: (n) => `Aims and scope, publication details and journal information for ${n}.`,
  "editorial-board": (n) => `Meet the editorial board of ${n}: editors, associate editors and advisers.`,
  "author-guidelines": (n) => `How to prepare and submit a manuscript to ${n}: formatting, structure and referencing.`,
  policies: (n) => `Peer review, publication ethics, plagiarism, open access and copyright policies of ${n}.`,
  archive: (n) => `All published issues of ${n}, free to read and download.`,
  "call-for-papers": (n) => `Call for papers: submit your research to ${n}.`,
  submit: (n) => `Submit a manuscript to ${n}: steps, template and the editorial office contact.`,
  contact: (n) => `Contact the editorial office of ${n}.`,
};

/**
 * Metadata for pages inside a journal: canonical URL, Open Graph / X cards,
 * and the journal's own SEO overrides from Studio (meta title, description,
 * social image) where set. Preview images otherwise come from the journal's
 * generated /og/<journal> image.
 */
export async function journalMetadata(params: JournalParams, page?: string, subpath?: string): Promise<Metadata> {
  const { journal } = await params;
  if (journal === PLACEHOLDER) return {};
  const chrome = await getJournalChrome(journal);
  if (!chrome) return {};
  const name = cleanTitle(chrome.title);
  const full = chrome.shortTitle ? `${name} (${chrome.shortTitle})` : name;
  const path = subpath ? `/${journal}/${subpath}` : `/${journal}`;
  const ogImage = chrome.seo?.ogImage ? urlFor(chrome.seo.ogImage).width(1200).height(630).fit("crop").url() : ogJournal(journal);

  if (!page) {
    const meta = pageMeta({
      title: chrome.seo?.metaTitle || full,
      description:
        chrome.seo?.metaDescription ||
        chrome.description ||
        `${name} is a peer-reviewed, open-access journal published by ${chrome.department ? `the ${chrome.department}, ` : ""}Taraba State University, Jalingo.`,
      path,
      images: [ogImage],
    });
    return { ...meta, title: { absolute: `${chrome.seo?.metaTitle || full} | TSU Journals` } };
  }
  return pageMeta({
    title: `${page} | ${chrome.shortTitle || name}`,
    description: subpath && PAGE_DESCRIPTIONS[subpath] ? PAGE_DESCRIPTIONS[subpath](name) : chrome.description,
    path,
    images: [ogImage],
  });
}
