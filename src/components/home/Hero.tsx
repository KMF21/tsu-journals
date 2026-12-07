import { BookOpenText, Globe2, ShieldCheck } from "lucide-react";
import Image from "next/image";

import { UniversityLogo } from "@/components/site/UniversityLogo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DEFAULTS, type ResolvedSettings } from "@/lib/site";
import { urlFor } from "@/sanity/lib/image";
import type { HomeData } from "@/sanity/lib/types";

function heroStats(stats: HomeData["stats"]) {
  if (stats.articles > 0) {
    return [
      { value: String(stats.journals), label: stats.journals === 1 ? "Journal" : "Journals" },
      { value: String(stats.articles), label: "Articles published" },
      { value: "100%", label: "Open access" },
    ];
  }
  return [
    { value: "100%", label: "Open access" },
    { value: "Free", label: "To read & download" },
    { value: "24/7", label: "Online access" },
  ];
}

const chips = [
  { icon: ShieldCheck, title: "Peer reviewed", text: "Scholarly standards", className: "-left-4 top-8 md:-left-10" },
  { icon: BookOpenText, title: "Open access", text: "Free to read & cite", className: "-left-2 bottom-10 md:-left-8" },
  { icon: Globe2, title: "Global reach", text: "Built for indexing", className: "-right-3 top-1/2 md:-right-8" },
];

export function Hero({ settings, stats }: { settings: ResolvedSettings; stats: HomeData["stats"] }) {
  const { hero } = settings;
  const imageSrc = hero.image ? urlFor(hero.image).width(1400).height(1050).fit("crop").url() : DEFAULTS.heroImageSrc;
  const imageAlt = hero.image?.alt || DEFAULTS.heroImageAlt;

  return (
    <section className="relative isolate overflow-hidden bg-[#f3f7ff]">
      {/* Decorative circles (from the reference design) */}
      <span aria-hidden className="absolute -top-24 right-[8%] -z-10 size-[26rem] rounded-full bg-primary/[0.06]" />
      <span aria-hidden className="absolute bottom-10 -left-20 -z-10 size-72 rounded-full bg-primary/[0.05]" />

      {/* TSU crest watermark */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-[-9rem] -z-10 hidden -translate-y-1/2 opacity-[0.035] md:block lg:left-[-7rem]">
        <UniversityLogo logo={settings.universityLogo} size={560} decorative className="grayscale" />
      </div>

      <div className="container-page grid items-center gap-14 py-16 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:py-24">
        {/* Text column */}
        <div>
          <p className="mb-6 inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-5 pl-1.5 text-sm font-semibold text-primary shadow-(--shadow-soft)">
            <span className="flex size-9 items-center justify-center rounded-full bg-white">
              <UniversityLogo logo={settings.universityLogo} size={34} priority decorative />
            </span>
            {hero.eyebrow}
          </p>

          <h1 className="text-[1.9rem] leading-[1.15] sm:text-5xl sm:leading-[1.12] lg:text-[3.4rem]">{hero.headline}</h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed sm:mt-6 sm:text-lg text-body">{hero.subheadline}</p>

          <dl className="mt-9 grid max-w-lg grid-cols-3 gap-6">
            {heroStats(stats).map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="mt-1 text-sm font-medium text-muted">{s.label}</dt>
                <dd className="order-first font-heading text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={hero.primaryCta.href} variant="solid">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        {/* Photo column */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-(--shadow-lift) ring-8 ring-white">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
              className="object-cover"
            />
          </div>

          {chips.map(({ icon: Icon, title, text, className }) => (
            <div
              key={title}
              className={`absolute hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-(--shadow-lift) sm:flex ${className}`}
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary-tint text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="block text-xs text-muted">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
