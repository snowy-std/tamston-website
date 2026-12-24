import Link from "next/link";
import { Mark } from "@/components/brand/Logo";
import { NAV, SERVICES, SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="wrap grid gap-12 py-20 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Mark className="size-7" />
          <p className="mt-6 max-w-xs text-xl leading-snug tracking-[-0.02em]">
            Software for growing companies, <span className="accent text-dim">built properly</span> and owned by you.
          </p>
        </div>
        {[
          ["Studio", [{ href: "/", label: "Home" }, ...NAV, { href: "/contact", label: "Contact" }]],
          ["Services", SERVICES.map((s) => ({ href: `/services#${s.id}`, label: s.name }))],
          ["Contact", [{ href: `mailto:${SITE.email}`, label: SITE.email }]],
        ].map(([title, links]) => (
          <nav key={title as string} aria-label={`Footer ${title}`}>
            <p className="text-sm text-dim">{title as string}</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {(links as { href: string; label: string }[]).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-fg/85 transition-colors hover:text-fg">{l.label}</Link>
                </li>
              ))}
              {title === "Contact" && <li className="text-dim">Based in {SITE.base}</li>}
            </ul>
          </nav>
        ))}
      </div>
      <div aria-hidden="true" className="group relative mx-auto h-[0.78em] w-fit cursor-default overflow-hidden text-center text-[clamp(5rem,21vw,19rem)] leading-[0.9] font-light tracking-[-0.06em] select-none">
        <p className="bg-gradient-to-b from-white/[0.14] to-transparent bg-clip-text text-transparent transition-opacity duration-700 group-hover:opacity-0">Tamston</p>
        <p className="absolute inset-0 bg-gradient-to-b from-white/70 via-signal-2/45 to-transparent bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">Tamston</p>
      </div>
      <div className="wrap flex flex-col justify-between gap-2 border-t border-line py-6 text-xs text-dim sm:flex-row">
        <p>© {SITE.year} Tamston</p>
        <p>You own the code. Always.</p>
      </div>
    </footer>
  );
}
