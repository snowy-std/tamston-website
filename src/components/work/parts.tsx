import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProductMark } from "@/components/work/marks";
import { pill } from "@/components/shared/Button";
import { Journey } from "@/components/work/Journey";
import type { Project } from "@/content/work";
import { cn } from "@/lib/utils";

export function LiveLink({ project: p, className }: { project: Project; className?: string }) {
  return <a href={p.live} target="_blank" rel="noopener" className={cn(pill, className)}>Open {p.name} <ArrowUpRight className="size-4" /><span className="sr-only">(new tab)</span></a>;
}

export function MarkTile({ project: p }: { project: Project }) {
  return (
    <Link href={`/work/${p.slug}`} className="group flex aspect-square flex-col items-center justify-center gap-6 rounded-lg bg-[#f7f7f4] p-4 sm:gap-9 text-center text-ink transition-colors hover:bg-ink hover:text-white lg:aspect-[1/1.05]">
      <span aria-hidden="true" className="group-hover:[&_img]:invert"><ProductMark slug={p.slug} className="h-14 sm:h-24 xl:h-28" /></span>
      <span className="text-base font-semibold tracking-[-0.03em] sm:text-2xl">{p.name}</span>
    </Link>
  );
}

/** One project on the Work page: its logo, name and one line, next to a film of what it does. */
export function ProjectBanner({ project: p }: { project: Project }) {
  return (
    <div className="group relative flex flex-col overflow-clip rounded-lg text-white lg:block" style={{ backgroundColor: p.field }}>
      <Journey project={p} beside />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[39%] lg:block" style={{ background: `linear-gradient(90deg, ${p.field} 80%, transparent)` }} />
      <div className="p-5 sm:p-10 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[35%] lg:flex-col lg:justify-between">
        <ProductMark slug={p.slug} white className="h-10 self-start sm:h-14" />
        <div className="mt-8">
          <h2 className="text-4xl leading-none font-semibold tracking-[-0.045em] text-balance sm:text-5xl xl:text-6xl">
            {p.name}.
          </h2>
          <p className="mt-3 text-2xl leading-[1.12] font-semibold tracking-[-0.035em] text-balance text-white/75 sm:text-3xl">{p.short}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {/* The whole block is the link; this only shows it. */}
            <span aria-hidden="true" className={cn(pill, "bg-white text-ink group-hover:bg-white/85")}>See how <ArrowRight className="size-4" /></span>
            {p.live ? <LiveLink project={p} className="relative z-10 text-white ring-1 ring-white/50 hover:bg-white/15" />
              : p.demo?.startsWith("Try") && <Link href={`/work/${p.slug}#demo`} className={cn(pill, "relative z-10 text-white ring-1 ring-white/50 hover:bg-white/15")}>{p.demo}</Link>}
          </div>
        </div>
      </div>
      <Link href={`/work/${p.slug}`} aria-label={`${p.name}: see the case study`} className="absolute inset-0 rounded-lg focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-white" />
    </div>
  );
}
