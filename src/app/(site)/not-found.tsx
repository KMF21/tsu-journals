import { Compass } from "lucide-react";
import Link from "next/link";

import { UniversityLogo } from "@/components/site/UniversityLogo";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col bg-[#f3f7ff]">
      <header className="bg-primary">
        <div className="container-page flex h-[76px] items-center">
          <Link href="/" className="flex items-center gap-3 font-heading text-xl font-bold text-white">
            <span className="flex size-11 items-center justify-center rounded-full bg-white p-0.5">
              <UniversityLogo size={40} decorative />
            </span>
            TSU Journals
          </Link>
        </div>
      </header>
      <div className="container-page flex flex-1 flex-col items-center justify-center py-20 text-center">
        <span className="mb-6 flex size-20 items-center justify-center rounded-full bg-white text-primary shadow-(--shadow-soft)">
          <Compass className="size-9" aria-hidden />
        </span>
        <p className="text-sm font-semibold tracking-[0.18em] text-gold-ink uppercase">Error 404</p>
        <h1 className="mt-2 text-3xl sm:text-4xl md:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-md text-lg">
          The page you are looking for doesn&apos;t exist or has moved. Try the journals directory or search.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/journals" className="rounded-full bg-primary px-7 py-3 font-semibold text-white hover:bg-primary-dark">
            Browse Journals
          </Link>
          <Link href="/search" className="rounded-full border-2 border-primary px-7 py-3 font-semibold text-primary hover:bg-primary hover:text-white">
            Search Articles
          </Link>
        </div>
      </div>
    </main>
  );
}
