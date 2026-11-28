import Link from "next/link";

import { NAV_LINKS, type ResolvedSettings } from "@/lib/site";

import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { UniversityLogo } from "./UniversityLogo";

const CTA = { label: "Browse Journals", href: "/journals" };

/** Platform header: solid indigo bar, crest + wordmark, underlined nav, pill CTA. */
export function SiteHeader({ settings }: { settings: ResolvedSettings }) {
  return (
    <header className="sticky top-0 z-40 bg-primary shadow-[0_2px_20px_-8px_rgb(15_27_61/0.5)]">
      {settings.announcement ? (
        <div className="bg-gold text-ink">
          <div className="container-page py-2 text-center text-sm font-medium">
            {settings.announcement.href ? (
              <Link href={settings.announcement.href} className="underline-offset-4 hover:underline">
                {settings.announcement.text}
              </Link>
            ) : (
              settings.announcement.text
            )}
          </div>
        </div>
      ) : null}

      <div className="container-page flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${settings.platformName} home`}>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm">
            <UniversityLogo logo={settings.universityLogo} size={44} priority decorative />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-xl font-bold text-white md:text-[1.4rem]">
              {settings.platformName}
            </span>
            <span className="hidden text-xs font-medium tracking-wide text-white/70 sm:block">
              {settings.universityName}
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <NavLinks items={NAV_LINKS} />
          <Link
            href={CTA.href}
            className="rounded-full border border-white/40 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-primary"
          >
            {CTA.label}
          </Link>
        </nav>

        <MobileNav items={NAV_LINKS} cta={CTA} />
      </div>
    </header>
  );
}
