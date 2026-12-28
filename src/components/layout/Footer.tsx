import Link from "next/link";
import { FooterForm } from "@/components/layout/FooterForm";
import { NAV, SERVICES, SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative z-10 bg-[#0e0d0b] text-[#e8e8e8]">
      <div className="wide pt-20 pb-8 sm:pt-28">
        <p className="text-[clamp(6rem,22.5vw,27rem)] leading-[0.9] font-bold tracking-[-0.045em]">Done!</p>
        <div className="mt-24 grid gap-x-8 gap-y-14 sm:mt-40 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]">
          <nav aria-label="Footer">
            <ul className="space-y-4 text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]">
              {[...NAV, { href: "/contact", label: "Contact" }].map((l) => <li key={l.href}><Link href={l.href} className="transition-opacity hover:opacity-60">{l.label}.</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Footer services">
            <ul className="space-y-1 text-[15px] font-medium">
              {SERVICES.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className="inline-block py-1.5 transition-opacity hover:opacity-60">{s.name}.</Link></li>)}
            </ul>
          </nav>
          <div className="sm:col-span-2 lg:col-span-1"><FooterForm /></div>
        </div>
        <div className="mt-24 flex flex-col justify-between gap-2 text-sm font-medium text-white/70 sm:flex-row">
          <p>© {SITE.year} {SITE.name}. Based in {SITE.base}.</p>
          <p><Link href="/privacy" className="underline underline-offset-3 hover:text-white">Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
