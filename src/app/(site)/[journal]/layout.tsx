import type { CSSProperties } from "react";
import { Suspense } from "react";

import { JournalHeader } from "@/components/journal/JournalHeader";
import { PlatformBar } from "@/components/journal/PlatformBar";
import { BackToTop } from "@/components/site/BackToTop";
import { SiteFooter } from "@/components/site/SiteFooter";
import { journalThemeVars } from "@/lib/color";
import { requireJournal, type JournalParams } from "@/lib/journal";
import { resolveSettings } from "@/lib/site";
import { getFooterJournals, getJournalStaticParams, getSiteSettings } from "@/sanity/lib/data";

export const generateStaticParams = getJournalStaticParams;

/**
 * Every journal page shares this chrome: the platform bar, the journal's own
 * header in its accent colour, and the platform footer. The accent colour is
 * applied as CSS variables, so all journal components theme themselves.
 */
export default function JournalLayout({ children, params }: { children: React.ReactNode; params: JournalParams }) {
  return (
    <Suspense fallback={<JournalShellFallback />}>
      <JournalShell params={params}>{children}</JournalShell>
    </Suspense>
  );
}

async function JournalShell({ children, params }: { children: React.ReactNode; params: JournalParams }) {
  const journal = await requireJournal(params);
  const [settings, footerJournals] = await Promise.all([getSiteSettings(), getFooterJournals()]);
  const resolved = resolveSettings(settings);

  return (
    <div style={journalThemeVars(journal.accent) as CSSProperties} className="journal-theme flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:font-semibold focus:text-accent"
      >
        Skip to content
      </a>
      <PlatformBar settings={resolved} />
      <JournalHeader journal={journal} />
      <main id="main" className="flex-1 bg-surface-alt">
        {children}
      </main>
      <SiteFooter settings={resolved} journals={footerJournals} />
      <BackToTop />
      <div id="journal-overlays" />
    </div>
  );
}

function JournalShellFallback() {
  return (
    <div className="min-h-dvh animate-pulse">
      <div className="h-11 bg-primary-dark" />
      <div className="h-44 bg-primary" />
      <div className="container-page space-y-4 py-16">
        <div className="h-8 w-1/2 rounded-lg bg-line" />
        <div className="h-4 w-3/4 rounded bg-line" />
        <div className="h-4 w-2/3 rounded bg-line" />
      </div>
    </div>
  );
}
