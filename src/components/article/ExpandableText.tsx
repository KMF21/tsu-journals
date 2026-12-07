"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

/**
 * Long text (an abstract) shown clamped to a few lines with a "Read more" toggle.
 * The full text is always in the HTML, so search engines and Google Scholar still read all of it.
 */
export function ExpandableText({ text, minChars = 420 }: { text: string; minChars?: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const long = text.length > minChars;

  return (
    <div>
      <p
        id={id}
        className={`font-serif text-base leading-[1.8] text-ink md:text-[1.1rem] md:leading-[1.85] ${
          long && !open ? "line-clamp-6 md:line-clamp-5" : ""
        }`}
      >
        {text}
      </p>
      {long ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full text-sm font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {open ? "Show less" : "Read more"}
          <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
