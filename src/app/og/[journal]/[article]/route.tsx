import { issueLabel } from "@/components/journal/IssueCard";
import { formatAuthors } from "@/lib/format";
import { renderOgCard } from "@/lib/og";
import { SITE, cleanTitle } from "@/lib/seo";
import { getArticle, getJournalChrome } from "@/sanity/lib/data";

const CACHE = "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800";

/** Article preview image (1200×630): /og/<journal>/<article> */
export async function GET(_req: Request, { params }: { params: Promise<{ journal: string; article: string }> }) {
  const { journal, article } = await params;
  const [j, a] = await Promise.all([getJournalChrome(journal), getArticle(journal, article)]);
  const res =
    j && a
      ? await renderOgCard({
          eyebrow: [a.articleType || "Research Article", j.shortTitle].filter(Boolean).join(" · "),
          title: a.title,
          serifTitle: true,
          subtitle: formatAuthors((a.authors ?? []).map((x) => x.name), 3),
          meta: [cleanTitle(j.title), a.issue ? `${issueLabel(a.issue)} (${a.issue.year})` : null].filter(Boolean).join(" · "),
          accent: j.accent,
          badge: j.shortTitle,
        })
      : await renderOgCard({ eyebrow: "TSU Journals", title: SITE.title, subtitle: SITE.shortDescription });
  res.headers.set("Cache-Control", CACHE);
  return res;
}
