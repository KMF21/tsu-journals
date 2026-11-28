import Image from "next/image";

import { urlFor } from "@/sanity/lib/image";
import type { SanityImageWithAlt } from "@/sanity/lib/types";

/** The journal's logo, or a monogram of its short title on the accent colour. */
export function JournalMark({
  logo,
  label,
  size = 56,
  className = "",
}: {
  logo?: SanityImageWithAlt;
  label: string;
  size?: number;
  className?: string;
}) {
  if (logo) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image src={urlFor(logo).width(size * 2).height(size * 2).url()} alt="" width={size} height={size} className="object-contain" />
      </span>
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-white font-heading font-bold text-accent ${className}`}
      style={{ width: size, height: size, fontSize: size * (label.length > 4 ? 0.24 : 0.3) }}
      aria-hidden
    >
      {label.slice(0, 6)}
    </span>
  );
}
