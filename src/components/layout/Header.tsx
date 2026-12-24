"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/shared/Button";
import { NAV } from "@/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled && "bg-gradient-to-b from-night/80 to-transparent")}>
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="Tamston, home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 rounded-full bg-white/[0.04] p-1 ring-1 ring-line backdrop-blur-md md:block">
          <ul className="flex">
            {NAV.map((n) => {
              const active = path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("block rounded-full px-4 py-1.5 text-sm text-dim transition-colors hover:text-fg", active && "bg-white/[0.08] text-fg")}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/contact" className="hidden h-9 px-4 text-sm sm:inline-flex">Start a project</Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-fg ring-1 ring-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap pb-5 md:hidden">
          <ul className="space-y-1 rounded-2xl bg-panel p-2 ring-1 ring-line">
            {[...NAV, { href: "/contact", label: "Start a project" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block rounded-xl px-4 py-3 text-lg hover:bg-white/[0.05]">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
