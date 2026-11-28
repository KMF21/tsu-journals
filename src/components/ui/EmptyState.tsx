import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  children,
  tone = "journal",
}: {
  icon: LucideIcon;
  title: string;
  children?: React.ReactNode;
  tone?: "journal" | "platform";
}) {
  const tint = tone === "journal" ? "bg-accent-tint text-accent" : "bg-primary-tint text-primary";
  return (
    <div className="mx-auto max-w-xl rounded-3xl bg-white px-8 py-12 text-center shadow-(--shadow-soft)">
      <span className={`mx-auto mb-5 flex size-16 items-center justify-center rounded-full ${tint}`}>
        <Icon className="size-7" aria-hidden />
      </span>
      <h2 className="text-xl">{title}</h2>
      {children ? <div className="mt-2">{children}</div> : null}
    </div>
  );
}
