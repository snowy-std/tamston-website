import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AllocationApp } from "@/components/work/AllocationApp";
import { FernwayScene } from "@/components/work/FernwayScene";
import { KestrelScene } from "@/components/work/KestrelScene";
import { MercuryScene } from "@/components/work/MercuryScene";
import { NexusScene } from "@/components/work/NexusScene";
import { Journey } from "@/components/work/Journey";
import { MotifArt } from "@/components/shared/Motif";
import { StepRow } from "@/components/shared/StepRow";
import { Features } from "@/components/work/Features";
import { Cta } from "@/components/shared/Cta";
import { pill } from "@/components/shared/Button";
import { LiveLink, ProjectBanner } from "@/components/work/parts";
import { FEATURES } from "@/content/features";
import { getProject, nextProject, PROJECTS, type Project } from "@/content/work";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

// Every case study is built ahead of time; nothing here is rendered per visit.
export const ensureStatic = "navigation";
// No loading placeholder: it flashed blank and made the page jump on first load.
export const instant = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.line} ${p.now}`, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title: `${p.name} · ${SITE.name}`, description: p.line, url: `/work/${p.slug}`, ...(p.cover && { images: [{ url: p.cover.src, width: p.cover.w, height: p.cover.h, alt: p.cover.alt }] }) } };
}

function Scene({ p }: { p: Project }) {
  const heading = (
    <div>
      <h2 className="text-[clamp(2.75rem,6vw,6rem)] leading-[0.95] font-bold tracking-[-0.055em]">{p.scene.title}</h2>
      <p className="mt-4 max-w-[36ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty opacity-70 sm:text-2xl">{p.scene.body}</p>
    </div>
  );
  switch (p.scene.key) {
    case "fernway": return <div className="bg-[#f7f7f4]"><FernwayScene heading={heading} /></div>;
    case "kestrel": return <div className="wide"><KestrelScene heading={heading} /></div>;
    case "mercury": return <div className="bg-[#f7f7f4]"><MercuryScene heading={heading} /></div>;
    case "nexus": return <div className="bg-[#f7f7f4]"><NexusScene heading={heading} /></div>;
    case "clinvolt": return null;
    case "allocation": return <div className="wide">{heading}<div className="mt-10"><AllocationApp /></div></div>;
  }
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const live = p.scene.key === "allocation";
  const features = FEATURES[p.slug], rest = features.filter((_, i) => !p.steps.some((s) => s.reel === i));

  return (
    <article className="bg-white text-ink">
      <header className="wide pt-28 sm:pt-36">
        <h1 className={cn(p.name.length > 12 ? "text-[clamp(3.4rem,12vw,13rem)]" : "text-[clamp(4.2rem,16.5vw,18rem)]", "leading-[0.88] font-bold tracking-[-0.045em] text-balance")}>{p.name}.</h1>
        <p className="say mt-6 max-w-[27ch] sm:mt-10">{p.line}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {p.live && <LiveLink project={p} className="bg-ink text-white hover:bg-ink/80" />}
          {p.demo && <a href="#demo" className={cn(pill, p.live ? "ring-1 ring-ink/25 hover:bg-ink/5" : "bg-ink text-white hover:bg-ink/80")}>{p.demo}</a>}
          <Link href="/contact" className={cn(pill, p.live || p.demo ? "ring-1 ring-ink/25 hover:bg-ink/5" : "bg-ink text-white hover:bg-ink/80")}>Build something like this</Link>
        </div>
        <Journey project={p} className="mt-14 rounded-lg sm:mt-20" />
      </header>

      <section className={cn("wide grid gap-2 py-2 lg:grid-cols-3", live && "pt-14 sm:pt-20")} aria-label="In short">
        {([["Who is it for?", p.who, "who"], ["Before", p.before, "before"], ["Now", p.now, "now"]] as const).map(([k, v, m], i) => (
          <div key={k} className={cn("flex flex-col overflow-clip rounded-lg p-6 sm:p-8", i === 2 ? "text-white" : "bg-[#f7f7f4]")} style={i === 2 ? { backgroundColor: p.field } : undefined}>
            <h2 className={cn("text-lg font-semibold tracking-[-0.02em]", i < 2 && "text-ink/65")}>{k}</h2>
            <MotifArt name={m} bg={i === 2 ? p.field : "#f7f7f4"} a={i === 2 ? "#ffd35c" : p.field} b={i === 2 ? "#ffd35c" : "#b9bdc9"} className="my-6 aspect-[5/4] w-full" />
            <p className="max-w-[20ch] text-[clamp(1.6rem,2.3vw,2.5rem)] leading-[1.12] font-semibold tracking-[-0.04em] text-pretty">{v}</p>
          </div>
        ))}
      </section>

      {p.steps.length > 0 && (
        <section className="wide pt-24 sm:pt-36" aria-labelledby="how">
          <h2 id="how" className="text-[clamp(2.75rem,6vw,6rem)] leading-[0.95] font-bold tracking-[-0.055em]">How it works.</h2>
          <ol className="mt-12 space-y-20 sm:mt-16 lg:space-y-2">
            {p.steps.map((s, i) => (
              <StepRow key={s.title} n={i + 1} title={s.title} body={s.body} reel={features[s.reel]} color={p.field} />
            ))}
          </ol>
        </section>
      )}

      <Features title={p.steps.length ? "It also does this." : "How it works."} items={rest} color={p.field} />

      {p.demo && <section id="demo" className={cn("scroll-mt-20", live && "pt-24 sm:pt-32")}><Scene p={p} /></section>}

      <section className="wide grid gap-8 py-24 sm:py-36 lg:grid-cols-2">
        <h2 className="text-[clamp(2.25rem,4vw,4rem)] leading-none font-bold tracking-[-0.05em]">Good to know.</h2>
        <div>
          <p className="max-w-[34ch] text-2xl leading-snug font-semibold tracking-[-0.03em] text-pretty">{p.honest}</p>
          {p.stack && <details className="mt-10 border-t border-ink/15 pt-4 text-lg">
            <summary className="min-h-11 cursor-pointer py-2 font-semibold tracking-[-0.02em]">For technical readers: what it’s made with</summary>
            <p className="mt-2 max-w-[56ch] leading-relaxed text-ink/70">{p.stack}</p>
          </details>}
        </div>
      </section>

      <section className="wide pb-2" aria-labelledby="next">
        <h2 id="next" className="mb-8 text-[clamp(2.25rem,4vw,4rem)] leading-none font-bold tracking-[-0.05em]">Next.</h2>
        <ProjectBanner project={nextProject(p.slug)} />
      </section>
      <Cta />
    </article>
  );
}
