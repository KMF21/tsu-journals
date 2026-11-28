"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

export interface JournalNavItem {
  href: string;
  label: string;
}

const noopSubscribe = () => () => {};

function isActive(pathname: string, href: string, home: string) {
  if (href === home) return pathname === home;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Journal navigation: underline on the active item (desktop) and a drawer (mobile). */
export function JournalNav({
  items,
  home,
  cta,
}: {
  items: JournalNavItem[];
  home: string;
  cta: JournalNavItem;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // The drawer renders into #journal-overlays (inside the journal's themed
  // wrapper, outside the header) so the header's overflow can't clip it.
  const overlayRoot = useSyncExternalStore(
    noopSubscribe,
    () => document.getElementById("journal-overlays"),
    () => null,
  );

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Desktop */}
      <div className="hidden items-center justify-between gap-6 lg:flex">
        <ul className="flex flex-wrap items-center gap-1">
          {items.map((item) => {
            const active = isActive(pathname, item.href, home);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative block px-3 py-3.5 text-[0.93rem] font-medium transition after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-current after:transition-transform ${
                    active
                      ? "opacity-100 after:scale-x-100"
                      : "opacity-80 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={cta.href}
          className="shrink-0 rounded-full border border-current/40 bg-white/10 px-6 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-accent"
        >
          {cta.label}
        </Link>
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-between py-2 lg:hidden">
        <Link
          href={cta.href}
          className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold"
        >
          {cta.label}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open journal menu"
          aria-expanded={open}
          aria-controls="journal-menu"
          className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold hover:bg-white/10"
        >
          Menu <Menu className="size-5" aria-hidden />
        </button>
      </div>

      {overlayRoot
        ? createPortal(
            <>
              <div
                className={`fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm transition-opacity lg:hidden ${
                  open ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                onClick={() => setOpen(false)}
                aria-hidden
              />
              <nav
                id="journal-menu"
                aria-label="Journal"
                className={`fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col bg-white text-ink shadow-(--shadow-lift) transition-transform duration-300 lg:hidden ${
                  open ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <div className="flex items-center justify-between border-b border-line px-6 py-5">
                  <span className="font-heading text-lg font-bold">
                    Journal menu
                  </span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="flex size-10 items-center justify-center rounded-full hover:bg-surface-alt"
                  >
                    <X className="size-5" aria-hidden />
                  </button>
                </div>
                <ul className="flex-1 overflow-y-auto px-3 py-4">
                  {items.map((item) => {
                    const active = isActive(pathname, item.href, home);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-xl px-4 py-3 font-medium ${
                            active
                              ? "bg-accent-tint text-accent"
                              : "hover:bg-surface-alt"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </>,
            overlayRoot,
          )
        : null}
    </>
  );
}
