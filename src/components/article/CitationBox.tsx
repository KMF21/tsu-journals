"use client";

import { Check, Copy, Download, Quote } from "lucide-react";
import { useState } from "react";

type Format = "apa" | "bibtex" | "ris";

const LABELS: Record<Format, string> = { apa: "APA 7", bibtex: "BibTeX", ris: "RIS" };

/** "How to cite" with APA / BibTeX / RIS tabs, copy and download. */
export function CitationBox({
  apa,
  apaParts,
  bibtex,
  ris,
  fileBase,
}: {
  apa: string;
  apaParts: { before: string; journal: string; volume: string; after: string; link: string };
  bibtex: string;
  ris: string;
  fileBase: string;
}) {
  const [format, setFormat] = useState<Format>("apa");
  const [copied, setCopied] = useState(false);
  const text = format === "apa" ? apa : format === "bibtex" ? bibtex : ris;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function download() {
    const ext = format === "bibtex" ? "bib" : format === "ris" ? "ris" : "txt";
    const mime = format === "ris" ? "application/x-research-info-systems" : "text/plain";
    const url = URL.createObjectURL(new Blob([text], { type: `${mime};charset=utf-8` }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileBase}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section aria-labelledby="cite-heading" className="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft) md:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="cite-heading" className="flex items-center gap-2 text-xl">
          <Quote className="size-5 text-accent" aria-hidden /> How to cite
        </h2>
        <div role="tablist" aria-label="Citation format" className="flex rounded-full bg-surface-alt p-1">
          {(Object.keys(LABELS) as Format[]).map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={format === f}
              onClick={() => setFormat(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                format === f ? "bg-accent text-accent-fg shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              {LABELS[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface-alt p-4">
        {format === "apa" ? (
          <p className="font-serif leading-relaxed text-ink">
            {apaParts.before}
            <em>{apaParts.journal}</em>
            {apaParts.volume ? (
              <>
                , <em>{apaParts.volume}</em>
              </>
            ) : null}
            {apaParts.after}
            <a href={apaParts.link} className="break-all text-accent hover:underline">
              {apaParts.link}
            </a>
          </p>
        ) : (
          <pre className="overflow-x-auto text-xs leading-relaxed whitespace-pre-wrap text-ink">{text}</pre>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition hover:bg-accent-strong"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "Copied" : "Copy citation"}
        </button>
        <button
          type="button"
          onClick={download}
          className="inline-flex items-center gap-2 rounded-full border-2 border-accent px-5 py-2 text-sm font-semibold text-accent transition hover:bg-accent hover:text-accent-fg"
        >
          <Download className="size-4" aria-hidden /> Download {LABELS[format]}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Citation copied to clipboard" : ""}
        </span>
      </div>
    </section>
  );
}
