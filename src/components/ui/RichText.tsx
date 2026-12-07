import { PortableText, type PortableTextComponents } from "next-sanity";
import Image from "next/image";
import type { ComponentProps } from "react";

import { urlFor } from "@/sanity/lib/image";

type Value = ComponentProps<typeof PortableText>["value"];

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="my-4 leading-[1.8]">{children}</p>,
    h2: ({ children }) => <h2 className="mt-8 mb-3 text-xl sm:mt-10 sm:mb-4 sm:text-2xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-6 mb-2 text-lg sm:mt-8 sm:mb-3 sm:text-xl">{children}</h3>,
    h4: ({ children }) => <h4 className="mt-6 mb-2 text-lg">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-accent bg-accent-tint px-6 py-4 italic text-ink">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-6 marker:text-accent">{children}</ul>,
    number: ({ children }) => <ol className="my-4 list-decimal space-y-2 pl-6 marker:text-accent">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      const href = (value as { href?: string } | undefined)?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const v = value as { asset?: unknown; alt?: string; caption?: string };
      if (!v?.asset) return null;
      return (
        <figure className="my-8">
          <Image
            src={urlFor(v as never).width(1200).url()}
            alt={v.alt ?? ""}
            width={1200}
            height={750}
            className="h-auto w-full rounded-2xl"
          />
          {v.caption ? <figcaption className="mt-2 text-center text-sm text-muted">{v.caption}</figcaption> : null}
        </figure>
      );
    },
    callout: ({ value }) => {
      const v = value as { tone?: string; text?: string };
      return (
        <div
          className={`my-6 rounded-2xl border px-6 py-4 ${
            v.tone === "important" ? "border-gold/40 bg-gold-tint text-ink" : "border-accent/20 bg-accent-tint text-ink"
          }`}
        >
          {v.text}
        </div>
      );
    },
  },
};

/** Portable Text with the platform's reading styles (serif, comfortable line length). */
export function RichText({ value, className = "" }: { value?: Value | null; className?: string }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return null;
  return (
    <div className={`font-serif text-base text-body sm:text-[1.075rem] [&>*:first-child]:mt-0 ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
