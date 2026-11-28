import type { NextRequest } from "next/server";

import { PLACEHOLDER, getArticlePdf } from "@/sanity/lib/data";

/**
 * Same-domain PDF for an article: /<journal>/articles/<article>/pdf
 *
 * Google Scholar expects the full text on the same site as the article page,
 * so the PDF is streamed from the Sanity CDN through this route rather than
 * linked directly. Range requests are passed through for PDF viewers, and
 * responses are cached at the edge (reducing Sanity bandwidth).
 * Add ?download=1 to force a download instead of opening in the browser.
 */
type Params = Promise<{ journal: string; article: string }>;

const CACHE = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

async function handle(request: NextRequest, { params }: { params: Params }, method: "GET" | "HEAD") {
  const { journal, article } = await params;
  if (journal === PLACEHOLDER) return new Response("Not found", { status: 404 });

  const pdf = await getArticlePdf(journal, article);
  if (!pdf?.url) return new Response("PDF not found", { status: 404 });

  const range = request.headers.get("range");
  const upstream = await fetch(pdf.url, {
    method,
    headers: range ? { range } : undefined,
    cache: "no-store",
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response("PDF temporarily unavailable", { status: 502 });
  }

  const download = request.nextUrl.searchParams.get("download") === "1";
  const filename = `${journal}-${pdf.slug ?? article}`.slice(0, 120) + ".pdf";

  const headers = new Headers({
    "Content-Type": "application/pdf",
    "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
    "Cache-Control": CACHE,
    "Accept-Ranges": "bytes",
    "X-Robots-Tag": "noarchive",
  });
  for (const h of ["content-length", "content-range", "etag", "last-modified"]) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }

  return new Response(method === "HEAD" ? null : upstream.body, { status: upstream.status, headers });
}

export function GET(request: NextRequest, ctx: { params: Params }) {
  return handle(request, ctx, "GET");
}

export function HEAD(request: NextRequest, ctx: { params: Params }) {
  return handle(request, ctx, "HEAD");
}
