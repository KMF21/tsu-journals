import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { NAV_LINKS, type ResolvedSettings } from "@/lib/site";
import type { FooterJournal } from "@/sanity/lib/types";

import { CurrentYear } from "./CurrentYear";
import { SocialIcon } from "./SocialIcon";
import { UniversityLogo } from "./UniversityLogo";

const resources = [
  { href: "/journals", label: "All journals" },
  { href: "/search", label: "Search articles" },
  { href: "/about", label: "About TSU Journals" },
  { href: "/contact", label: "Contact us" },
];

export function SiteFooter({ settings, journals }: { settings: ResolvedSettings; journals: FooterJournal[] }) {
  const { contact } = settings;
  return (
    <footer className="bg-primary text-white/80">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="mb-5 inline-flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full bg-white p-0.5">
              <UniversityLogo logo={settings.universityLogo} size={44} decorative />
            </span>
            <span className="font-heading text-xl font-bold text-white sm:text-2xl">{settings.platformName}</span>
          </Link>
          <p className="max-w-sm leading-relaxed">{settings.footerText}</p>
          {settings.social.length ? (
            <ul className="mt-6 flex gap-3">
              {settings.social.map((s) =>
                s.url ? (
                  <li key={s._key}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.platform ?? "Social link"}
                      className="flex size-10 items-center justify-center rounded-full border border-white/35 text-white transition hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <SocialIcon platform={s.platform} />
                    </a>
                  </li>
                ) : null,
              )}
            </ul>
          ) : null}
        </div>

        <div>
          <h2 className="mb-5 text-lg text-white">Useful Links</h2>
          <ul className="space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-lg text-white">Journals</h2>
          <ul className="space-y-3">
            {journals.length ? (
              journals.map((j) => (
                <li key={j._id}>
                  <Link href={`/${j.slug}`} className="transition hover:text-gold">
                    {j.shortTitle || j.title}
                  </Link>
                </li>
              ))
            ) : (
              resources.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-lg text-white">Contact Us</h2>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
              <span className="whitespace-pre-line">{contact.address}</span>
            </li>
            {contact.phone ? (
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="hover:text-gold">
                  {contact.phone}
                </a>
              </li>
            ) : null}
            {contact.email ? (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
                  {contact.email}
                </a>
              </li>
            ) : null}
            <li>
              <a
                href={settings.universityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline-offset-4 hover:text-gold hover:underline"
              >
                Visit the university website
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page pb-8">
        <div className="flex flex-col items-center justify-between gap-2 rounded-2xl bg-white/[0.07] px-6 py-5 text-center text-sm md:flex-row md:text-left">
          <p>
            © <CurrentYear /> <span className="font-semibold text-white">{settings.platformName}</span>,{" "}
            {settings.universityName}. All rights reserved.
          </p>
          <p>
            Built and managed by{" "}
            <a
              href="https://www.kmfenterprise.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-gold"
            >
              KMF Enterprise
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
