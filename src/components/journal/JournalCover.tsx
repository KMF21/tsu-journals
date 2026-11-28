import Image from "next/image";

import { urlFor } from "@/sanity/lib/image";
import type { SanityImageWithAlt } from "@/sanity/lib/types";

/**
 * Portrait cover. Uses the uploaded cover image, otherwise a designed
 * placeholder in the journal's accent colour.
 */
export function JournalCover({
  image,
  title,
  shortTitle,
  caption,
  className = "",
  sizes = "240px",
  priority = false,
}: {
  image?: SanityImageWithAlt;
  title: string;
  shortTitle?: string | null;
  caption?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-accent shadow-(--shadow-lift) ${className}`}>
      {image ? (
        <Image
          src={urlFor(image).width(600).height(800).fit("crop").url()}
          alt={`Cover of ${title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col justify-between bg-[linear-gradient(160deg,var(--journal-accent),var(--journal-accent-strong))] p-[9%] text-accent-fg">
          <span aria-hidden className="h-1 w-10 rounded-full bg-gold" />
          <div>
            <p className="font-heading text-[clamp(1.1rem,2.6vw,1.9rem)] leading-none font-bold">{shortTitle || "TSU"}</p>
            <p className="mt-2 line-clamp-4 font-serif text-[clamp(0.62rem,1.1vw,0.85rem)] leading-snug opacity-90">{title}</p>
          </div>
          <p className="text-[clamp(0.55rem,0.9vw,0.7rem)] font-semibold tracking-wider uppercase opacity-80">
            {caption || "Taraba State University"}
          </p>
        </div>
      )}
    </div>
  );
}
