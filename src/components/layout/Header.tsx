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
  // The menu belongs to the page it was opened on, so it closes when the page changes.
  const [openOn, setOpenOn] = useState<string | null>(null), open = openOn === path;
  const [overFooter, setOverFooter] = useState(false);
  // Every page is white; the header turns light over the black footer.
  const onWhite = !overFooter;

  useEffect(() => {
    const on = () => setOverFooter((document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity) < 48);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", onWhite ? "text-ink" : "text-white")}>
      <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-40% to-transparent [mask-image:linear-gradient(black_55%,transparent)] backdrop-blur-md", onWhite ? "from-white" : "from-[#0e0d0b]")} />
      <div className="wide flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="Tamston, home" className="shrink-0">
          <Logo plain={onWhite} />
        </Link>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex">
            {NAV.map((n) => {
              const active = path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={cn("block px-4 py-1.5 text-base font-medium tracking-[-0.02em] transition-opacity hover:opacity-60", active && "font-bold")}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/contact" className={cn("hidden h-11 text-[15px] sm:inline-flex", !onWhite && "bg-white text-ink hover:bg-white/85")}>Book a free call</Button>
          <button
            type="button"
            className={cn("grid size-11 place-items-center rounded-full lg:hidden", onWhite ? "bg-ink text-white" : "bg-white text-ink")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenOn(open ? null : path)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wide pb-5 lg:hidden">
          <ul className="rounded-lg bg-ink p-3 text-white">
            {[...NAV, { href: "/contact", label: "Book a free call" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block px-4 py-3 text-2xl font-semibold tracking-[-0.04em]">{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
