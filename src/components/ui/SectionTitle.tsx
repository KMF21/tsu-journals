/**
 * Signature section heading: centred title flanked by short horizontal lines,
 * with an optional muted subtitle (from the Learner reference design).
 */
export function SectionTitle({
  title,
  subtitle,
  eyebrow,
  id,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  id?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-gold-ink">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="flex items-center justify-center gap-4 text-2xl sm:text-3xl md:text-4xl">
        <span aria-hidden className="hidden h-0.5 w-12 bg-accent sm:block" />
        <span>{title}</span>
        <span aria-hidden className="hidden h-0.5 w-12 bg-accent sm:block" />
      </h2>
      {subtitle ? <p className="mt-4 text-base text-muted md:text-lg">{subtitle}</p> : null}
    </div>
  );
}
