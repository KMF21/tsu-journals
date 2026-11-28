import { BackToTop } from "@/components/site/BackToTop";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { resolveSettings } from "@/lib/site";
import { getFooterJournals, getSiteSettings } from "@/sanity/lib/data";

/** Chrome for platform-level pages (home, journals directory, search, about, contact). */
export default async function PlatformLayout({ children }: { children: React.ReactNode }) {
  const [settings, journals] = await Promise.all([getSiteSettings(), getFooterJournals()]);
  const resolved = resolveSettings(settings);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:font-semibold focus:text-primary"
      >
        Skip to content
      </a>
      <SiteHeader settings={resolved} />
      <main id="main">{children}</main>
      <SiteFooter settings={resolved} journals={journals} />
      <BackToTop />
    </>
  );
}
