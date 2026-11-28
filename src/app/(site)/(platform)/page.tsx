import { CallsForPapers } from "@/components/home/CallsForPapers";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { JournalDirectory } from "@/components/home/JournalDirectory";
import { LatestArticles } from "@/components/home/LatestArticles";
import { WhyPublish } from "@/components/home/WhyPublish";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE, pageMeta, siteJsonLd } from "@/lib/seo";
import { siteUrl } from "@/sanity/env";
import { resolveSettings } from "@/lib/site";
import { getHomeData, getSiteSettings } from "@/sanity/lib/data";

export const metadata = { ...pageMeta({ title: SITE.title, path: "/" }), title: { absolute: SITE.title } };

export default async function HomePage() {
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeData()]);
  const resolved = resolveSettings(settings);

  return (
    <>
      <JsonLd data={siteJsonLd(siteUrl, `${siteUrl}/images/tsu-logo.png`)} />
      <Hero settings={resolved} stats={home.stats} />
      <JournalDirectory journals={home.journals} />
      <LatestArticles articles={home.latestArticles} />
      <WhyPublish items={resolved.whyPublish} />
      <CallsForPapers calls={home.callsForPapers} />
      <CtaBand />
    </>
  );
}
