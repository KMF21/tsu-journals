"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { NavItem } from "./NavLinks";

/** Slide-out drawer for small screens, with backdrop and body scroll lock. */
export function MobileNav({
  items,
  cta,
}: {
  items: readonly NavItem[];
  cta: { label: string; href: string };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10"
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <div
        className={`fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      <nav
        id="mobile-menu"
        aria-label="Main"
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(20rem,85vw)] flex-col bg-white shadow-(--shadow-lift) transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <span className="font-heading text-lg font-bold text-ink">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center rounded-full text-ink hover:bg-surface-alt"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-3 py-4">
          {items.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 font-medium ${
                    active ? "bg-primary-tint text-primary" : "text-ink hover:bg-surface-alt"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-line p-6">
          <Link
            href={cta.href}
            onClick={() => setOpen(false)}
            className="block rounded-full bg-primary px-6 py-3 text-center font-semibold text-white hover:bg-primary-dark"
          >
            {cta.label}
          </Link>
        </div>
      </nav>
    </div>
  );
}
