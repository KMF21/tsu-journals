const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function formatDate(value?: string | null) {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
}

/** "A. Bello, C. Danjuma & 2 others" */
export function formatAuthors(input?: (string | null)[] | null, max = 2) {
  const names = (input ?? []).filter((n): n is string => Boolean(n));
  if (!names.length) return "";
  if (names.length <= max) return names.join(" & ");
  const rest = names.length - max;
  return `${names.slice(0, max).join(", ")} & ${rest} other${rest > 1 ? "s" : ""}`;
}

export function initials(text: string) {
  return text
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-Z]/.test(w))
    .map((w) => w[0])
    .join("")
    .slice(0, 4)
    .toUpperCase();
}
