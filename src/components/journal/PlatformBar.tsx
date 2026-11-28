import { LayoutGrid, Search } from "lucide-react";
import Link from "next/link";

import { UniversityLogo } from "@/components/site/UniversityLogo";
import type { ResolvedSettings } from "@/lib/site";

/** Slim platform strip above every journal, so each journal is visibly part of TSU Journals. */
export function PlatformBar({ settings }: { settings: ResolvedSettings }) {
  return (
    <nav aria-label="TSU Journals" className="bg-primary-dark text-white">
      <div className="container-page flex h-11 items-center justify-between gap-4 text-sm">
        <Link href="/" className="flex items-center gap-2 font-semibold hover:text-gold">
          <span className="flex size-7 items-center justify-center rounded-full bg-white p-px">
            <UniversityLogo logo={settings.universityLogo} size={26} decorative />
          </span>
          {settings.platformName}
          <span className="hidden font-normal text-white/60 md:inline">· {settings.universityName}</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link href="/journals" className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-white/10">
            <LayoutGrid className="size-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">All journals</span>
          </Link>
          <Link href="/search" className="flex items-center gap-1.5 rounded-full px-3 py-1.5 hover:bg-white/10">
            <Search className="size-4" aria-hidden />
            <span className="sr-only sm:not-sr-only">Search</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
