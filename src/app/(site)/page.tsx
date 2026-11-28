import { BookOpenText, Globe2, ShieldCheck } from "lucide-react";
import Link from "next/link";

/**
 * Milestone 1 placeholder: verifies fonts, tokens and layout.
 * Replaced by the real platform home page in Milestone 3.
 */
const pillars = [
  { icon: BookOpenText, title: "Open access", text: "Every article free to read and download." },
  { icon: ShieldCheck, title: "Peer reviewed", text: "Scholarly standards across all journals." },
  { icon: Globe2, title: "Global visibility", text: "Built for indexing and discovery." },
];

export default function HomePage() {
  return (
    <main>
      <header className="bg-primary text-white">
        <div className="container-page flex h-18 items-center justify-between py-4">
          <span className="font-heading text-2xl font-bold">TSU Journals</span>
          <Link
            href="/studio"
            className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold transition hover:bg-white hover:text-primary"
          >
            Open Studio
          </Link>
        </div>
      </header>

      <section className="bg-primary-tint">
        <div className="container-page py-20 md:py-28">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            Taraba State University
          </p>
          <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">
            Research from Taraba State University, open to the world.
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed">
            TSU Journals is being set up. Departmental journals, issues and articles will appear here
            as soon as they are published in the Studio.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-(--radius-card) bg-white p-8 text-center shadow-(--shadow-soft)">
              <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-primary-tint text-primary">
                <Icon aria-hidden className="size-7" />
              </span>
              <h2 className="text-xl">{title}</h2>
              <p className="mt-3">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
