import {
  Award,
  BookOpenText,
  Clock3,
  FileText,
  Globe2,
  Search,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { SectionTitle } from "@/components/ui/SectionTitle";
import type { ResolvedSettings } from "@/lib/site";

const ICONS: Record<string, LucideIcon> = {
  "book-open": BookOpenText,
  "shield-check": ShieldCheck,
  globe: Globe2,
  clock: Clock3,
  award: Award,
  users: Users,
  search: Search,
  "file-text": FileText,
};

/** Mission / vision / values style icon cards; the middle card is highlighted. */
export function WhyPublish({ items }: { items: ResolvedSettings["whyPublish"] }) {
  const middle = Math.floor(items.length / 2);
  return (
    <section aria-labelledby="why-heading" className="py-20 md:py-24">
      <div className="container-page">
        <SectionTitle
          id="why-heading"
          eyebrow="Why publish with us"
          title="Research That Travels Further"
          subtitle="TSU Journals gives every departmental journal the infrastructure of an international publisher."
        />
        <ul className="grid gap-7 md:grid-cols-3">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon ?? ""] ?? BookOpenText;
            const featured = items.length === 3 && i === middle;
            return (
              <li
                key={item._key}
                className="rounded-(--radius-card) bg-white px-8 py-10 text-center shadow-(--shadow-soft) transition hover:-translate-y-1 hover:shadow-(--shadow-lift)"
              >
                <span
                  className={`mx-auto mb-6 flex size-16 items-center justify-center rounded-full ${
                    featured ? "bg-primary text-white" : "bg-primary-tint text-primary"
                  }`}
                >
                  <Icon className="size-7" aria-hidden />
                </span>
                <h3 className="text-xl">{item.title}</h3>
                {item.text ? <p className="mt-3 leading-relaxed">{item.text}</p> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
