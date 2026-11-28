import { NextResponse, type NextRequest } from "next/server";

/**
 * Returns a real HTTP 404 for unknown journal addresses (e.g. /jafx).
 *
 * With Cache Components, a notFound() thrown while a page streams keeps a 200
 * status (the page is still marked noindex). Checking the first path segment
 * here, before rendering starts, lets mistyped journal URLs return a true 404.
 *
 * Kept fast: the list of journal slugs is cached in memory (best effort),
 * re-checked once on a miss so newly published journals work immediately,
 * and the check fails open if Sanity can't be reached.
 */

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7pj9igpu";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const QUERY = encodeURIComponent(`*[_type == "journal" && defined(slug.current)].slug.current`);
const URL_ = `https://${projectId}.apicdn.sanity.io/v2026-11-01/data/query/${dataset}?query=${QUERY}`;

const TTL_MS = 120_000;
const MISS_RECHECK_MS = 15_000;

let cache: { slugs: Set<string>; at: number } | null = null;

async function loadSlugs(): Promise<Set<string> | null> {
  try {
    const res = await fetch(URL_, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string[] };
    cache = { slugs: new Set(json.result ?? []), at: Date.now() };
    return cache.slugs;
  } catch {
    return null;
  }
}

async function isKnownJournal(slug: string): Promise<boolean> {
  const age = cache ? Date.now() - cache.at : Infinity;
  let slugs = age < TTL_MS ? cache!.slugs : await loadSlugs();
  if (!slugs) return true; // fail open
  if (!slugs.has(slug) && Date.now() - (cache?.at ?? 0) > MISS_RECHECK_MS) {
    slugs = (await loadSlugs()) ?? slugs;
  }
  return slugs.has(slug);
}

export async function proxy(request: NextRequest) {
  const first = request.nextUrl.pathname.split("/")[1];
  if (!first || first.startsWith("__")) return NextResponse.next();

  if (!(await isKnownJournal(decodeURIComponent(first)))) {
    // A prerendered not-found route: rendered before streaming, so it returns 404.
    return NextResponse.rewrite(new URL("/journal-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Only paths whose first segment could be a journal; platform routes and assets are skipped.
  matcher: [
    "/((?!_next|studio|api|journals|search|about|contact|journal-not-found|og(?:/|$)|images|manifest\\.webmanifest|sitemap\\.xml|robots\\.txt|icon\\.png|apple-icon\\.png|favicon\\.ico)[^/.]+)(.*)",
  ],
};
