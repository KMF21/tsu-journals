import { CallsForPapers } from "@/components/home/CallsForPapers";
import { CtaBand } from "@/components/home/CtaBand";
import { Hero } from "@/components/home/Hero";
import { JournalDirectory } from "@/components/home/JournalDirectory";
import { LatestArticles } from "@/components/home/LatestArticles";
import { WhyPublish } from "@/components/home/WhyPublish";
import { resolveSettings } from "@/lib/site";
import { getHomeData, getSiteSettings } from "@/sanity/lib/data";

export default async function HomePage() {
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeData()]);
  const resolved = resolveSettings(settings);

  return (
    <>
      <Hero settings={resolved} stats={home.stats} />
      <JournalDirectory journals={home.journals} />
      <LatestArticles articles={home.latestArticles} />
      <WhyPublish items={resolved.whyPublish} />
      <CallsForPapers calls={home.callsForPapers} />
      <CtaBand />
    </>
  );
}
