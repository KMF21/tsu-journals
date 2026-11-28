import Image from "next/image";

import { DEFAULTS } from "@/lib/site";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageWithAlt } from "@/sanity/lib/types";

/** TSU crest: the logo uploaded in Site settings, or the bundled default. */
export function UniversityLogo({
  logo,
  size,
  className = "",
  priority = false,
  decorative = false,
}: {
  logo?: SanityImageWithAlt;
  size: number;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const src = logo ? urlFor(logo).width(size * 2).height(size * 2).url() : DEFAULTS.logoSrc;
  return (
    <Image
      src={src}
      alt={decorative ? "" : "Taraba State University logo"}
      width={size}
      height={size}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
