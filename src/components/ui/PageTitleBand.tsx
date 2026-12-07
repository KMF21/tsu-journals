import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

/** Light-tinted page title band with breadcrumbs (from the reference design). */
export function PageTitleBand({
  title,
  crumbs,
  intro,
  tone = "platform",
}: {
  title: string;
  crumbs: Crumb[];
  intro?: string | null;
  tone?: "platform" | "journal";
}) {
  return (
    <section className={tone === "journal" ? "bg-accent-tint" : "bg-[#f3f7ff]"}>
      <div className="container-page flex flex-col gap-3 py-10 md:flex-row md:items-end md:justify-between md:py-12">
        <div>
          <h1 className="text-[1.7rem] leading-tight sm:text-3xl md:text-4xl">{title}</h1>
          {intro ? <p className="mt-3 max-w-2xl text-base sm:text-lg">{intro}</p> : null}
        </div>
        <nav aria-label="Breadcrumb" className="shrink-0">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="size-3.5 text-muted" aria-hidden /> : null}
                {c.href ? (
                  <Link
                    href={c.href}
                    className={`hover:underline ${tone === "journal" ? "text-accent" : "text-primary"}`}
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
