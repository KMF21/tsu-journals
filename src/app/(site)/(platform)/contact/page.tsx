import { Clock3, Globe2, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageTitleBand } from "@/components/ui/PageTitleBand";
import { pageMeta } from "@/lib/seo";
import { resolveSettings } from "@/lib/site";
import { getSiteSettings } from "@/sanity/lib/data";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Contact the TSU Journals team at Taraba State University, Jalingo, Nigeria.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contact, universityUrl, universityName } = resolveSettings(await getSiteSettings());

  const cards = [
    { icon: MapPin, title: "Location", value: contact.address, href: null },
    contact.email ? { icon: Mail, title: "Email", value: contact.email, href: `mailto:${contact.email}` } : null,
    contact.phone ? { icon: Phone, title: "Call", value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, "")}` } : null,
    contact.officeHours ? { icon: Clock3, title: "Office hours", value: contact.officeHours, href: null } : null,
    { icon: Globe2, title: "University website", value: universityUrl.replace(/^https?:\/\//, ""), href: universityUrl },
  ].filter((c): c is NonNullable<typeof c> => c !== null);

  return (
    <>
      <PageTitleBand title="Contact" crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="container-page grid gap-8 py-14 lg:grid-cols-2">
        <div className="min-h-80 overflow-hidden rounded-(--radius-card) bg-primary-tint shadow-(--shadow-soft)">
          <iframe
            title={`Map of ${universityName}`}
            src={
              contact.mapEmbedUrl ||
              "https://www.google.com/maps?q=Taraba%20State%20University%2C%20Jalingo&output=embed"
            }
            className="size-full min-h-80 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {cards.map(({ icon: Icon, title, value, href }) => (
              <li key={title} className="flex gap-4 rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg">{title}</h2>
                  {href ? (
                    <a
                      href={href}
                      className="mt-1 block break-all hover:text-primary"
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 whitespace-pre-line">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-(--radius-card) border-l-4 border-gold bg-white p-6 shadow-(--shadow-soft)">
            <h2 className="text-lg">Questions about a specific journal?</h2>
            <p className="mt-2">
              Each journal lists its own editorial office on its Contact and Submit pages. Choose a journal from the{" "}
              <Link href="/journals" className="font-semibold text-primary hover:underline">
                journals directory
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
