import { renderOgCard } from "@/lib/og";
import { SITE, cleanTitle } from "@/lib/seo";
import { getJournalChrome } from "@/sanity/lib/data";

const CACHE = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

/** Journal preview image (1200×630) in the journal's accent colour: /og/<journal> */
export async function GET(_req: Request, { params }: { params: Promise<{ journal: string }> }) {
  const { journal } = await params;
  const j = await getJournalChrome(journal);
  const res = j
    ? await renderOgCard({
        eyebrow: [j.shortTitle, j.department].filter(Boolean).join(" · "),
        title: cleanTitle(j.title),
        subtitle:
          j.tagline && !/sample/i.test(j.tagline)
            ? j.tagline
            : `${j.publicationFrequency ? `${j.publicationFrequency} · ` : ""}Peer-reviewed journal of Taraba State University`,
        meta: (j.issnOnline || j.issnPrint) && (j.issnOnline || j.issnPrint) !== "0000-0000" ? `ISSN ${j.issnOnline || j.issnPrint}` : "Peer-reviewed · Open access",
        accent: j.accent,
        badge: j.shortTitle,
      })
    : await renderOgCard({ eyebrow: "TSU Journals", title: SITE.title, subtitle: SITE.shortDescription });
  res.headers.set("Cache-Control", CACHE);
  return res;
}
