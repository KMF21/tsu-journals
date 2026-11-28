import { renderOgCard } from "@/lib/og";
import { SITE } from "@/lib/seo";

/** Platform preview image (1200×630): /og */
export async function GET() {
  const res = await renderOgCard({
    eyebrow: "Official journal platform",
    title: "Research from Taraba State University, open to the world",
    subtitle: SITE.shortDescription,
    meta: "Peer-reviewed · Free to read, download and cite",
  });
  res.headers.set("Cache-Control", "public, max-age=3600, s-maxage=604800, stale-while-revalidate=86400");
  return res;
}
