import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";

import { readToken } from "@/sanity/env";
import { client } from "@/sanity/lib/client";

/**
 * Sanity Live Content API, set up for Next.js Cache Components.
 * Phase 1 serves published content only (no draft mode / visual editing),
 * so every fetch uses `perspective: "published"` and `stega: false`.
 */
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken,
  browserToken: readToken,
  strict: true,
});

/**
 * The app's single shared `'use cache'` boundary for Sanity reads.
 * `sanityFetch` tags the cache entry so <SanityLive /> can revalidate it
 * the moment content is published in Studio.
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  return sanityFetch(options);
};

/** Convenience wrapper for published-only reads. */
export async function fetchPublished<const Q extends string>(
  query: Q,
  params: Record<string, unknown> = {},
) {
  const { data } = await cachedSanity({ query, params, perspective: "published", stega: false });
  return data;
}
