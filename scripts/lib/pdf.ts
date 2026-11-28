/**
 * Minimal, dependency-free PDF writer for sample article PDFs.
 * A4 pages, Helvetica / Times, simple word-wrapped text and a "SAMPLE" mark.
 */

interface Line {
  text: string;
  font: "F1" | "F2" | "F3"; // Helvetica-Bold, Times-Roman, Helvetica
  size: number;
  gapBefore?: number;
  color?: [number, number, number];
}

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 64;

function esc(s: string) {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text: string, size: number, font: Line["font"]) {
  const avgChar = font === "F2" ? 0.46 : 0.52; // rough average glyph width (em)
  const max = Math.floor((PAGE_W - MARGIN * 2) / (size * avgChar));
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) {
      if (cur) lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

export interface PdfSection {
  heading?: string;
  body: string;
}

export function buildSamplePdf(opts: {
  journal: string;
  citation: string;
  title: string;
  authors: string;
  affiliations: string[];
  abstract: string;
  keywords: string[];
  sections: PdfSection[];
}): Buffer {
  const lines: Line[] = [];
  const add = (text: string, font: Line["font"], size: number, gapBefore = 0, color?: Line["color"]) => {
    wrap(text, size, font).forEach((t, i) => lines.push({ text: t, font, size, gapBefore: i === 0 ? gapBefore : 0, color }));
  };

  add(opts.journal, "F3", 9, 0, [0.35, 0.4, 0.5]);
  add(opts.citation, "F3", 9, 0, [0.35, 0.4, 0.5]);
  add(opts.title, "F1", 17, 18);
  add(opts.authors, "F3", 11, 10);
  opts.affiliations.forEach((a) => add(a, "F3", 9, 2, [0.35, 0.4, 0.5]));
  add("Abstract", "F1", 12, 18);
  add(opts.abstract, "F2", 11, 6);
  add(`Keywords: ${opts.keywords.join("; ")}`, "F3", 10, 8);
  for (const s of opts.sections) {
    if (s.heading) add(s.heading, "F1", 12, 16);
    s.body.split("\n\n").forEach((p, i) => add(p, "F2", 11, i === 0 ? 6 : 8));
  }
  add("Sample document generated to demonstrate the TSU Journals platform. Not a real publication.", "F3", 8, 22, [0.6, 0.45, 0]);

  // Paginate
  const pages: Line[][] = [[]];
  let y = PAGE_H - MARGIN;
  for (const l of lines) {
    const h = l.size * 1.45 + (l.gapBefore ?? 0);
    if (y - h < MARGIN + 20) {
      pages.push([]);
      y = PAGE_H - MARGIN;
    }
    y -= h;
    pages[pages.length - 1].push({ ...l, gapBefore: y } as Line & { gapBefore: number });
  }

  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };
  const catalogId = addObj(""); // placeholder, filled below
  const pagesId = addObj("");
  const f1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const f2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>");
  const f3 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");

  const pageIds: number[] = [];
  pages.forEach((pageLines, idx) => {
    let stream = "";
    // Faint diagonal SAMPLE watermark
    stream += "q 0.93 0.93 0.95 rg BT /F1 110 Tf 0.7071 0.7071 -0.7071 0.7071 150 260 Tm (SAMPLE) Tj ET Q\n";
    for (const l of pageLines) {
      const [r, g, b] = l.color ?? [0.06, 0.1, 0.24];
      stream += `BT ${r} ${g} ${b} rg /${l.font} ${l.size} Tf ${MARGIN} ${(l.gapBefore ?? 0).toFixed(2)} Td (${esc(l.text)}) Tj ET\n`;
    }
    stream += `BT 0.45 0.5 0.6 rg /F3 8 Tf ${PAGE_W / 2 - 10} 34 Td (${idx + 1}) Tj ET\n`;
    const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}endstream`);
    pageIds.push(
      addObj(
        `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R /F3 ${f3} 0 R >> >> /Contents ${contentId} 0 R >>`,
      ),
    );
  });
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(out, "latin1"));
    out += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(out, "latin1");
  out += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => (out += `${String(o).padStart(10, "0")} 00000 n \n`));
  out += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info << /Title (${esc(opts.title)}) /Producer (TSU Journals sample generator) >> >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, "latin1");
}
