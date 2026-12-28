import type { Metadata } from "next";
import { CardPile, PileCard } from "@/components/shared/CardPile";
import { CopyCost } from "@/components/services/CopyCost";
import { SelfCheck } from "@/components/services/SelfCheck";
import { Button } from "@/components/shared/Button";
import { Cta } from "@/components/shared/Cta";
import { MotifArt, type MotifName } from "@/components/shared/Motif";
import { PageHeader } from "@/components/shared/PageHeader";
import { BUY_OR_BUILD, INCLUDED, SERVICES } from "@/content/site";
import { getProject } from "@/content/work";
import { TONES } from "@/lib/tones";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description: "Custom platforms, web apps and SaaS, mobile apps, automation and AI, integrations, and data analytics, built by Tamston and owned by you.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Make it." lede="Six things we make. Start with the one that sounds like your week.">
        <ul className="mt-14 grid border-t border-ink/15 sm:mt-20 lg:grid-cols-2 lg:gap-x-12">
          {SERVICES.map((s) => (
            <li key={s.id} className="border-b border-ink/15">
              <a href={`#${s.id}`} className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 sm:py-6">
                <span className="text-2xl leading-tight font-bold tracking-[-0.045em] group-hover:text-signal sm:text-3xl">{s.pain}</span>
                <span className="text-lg font-medium tracking-[-0.02em] text-dim">{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>
      <section className="wide pt-24 pb-8 sm:pt-36 sm:pb-12" aria-label="Services">
        <CardPile step={16} ids={SERVICES.map((s) => s.id)}>
          {SERVICES.map((s, i) => { const tone = TONES[i % TONES.length]; return (
            <PileCard key={s.id} n={i + 1} title={`${s.name}.`} tone={tone} className="lg:min-h-[min(74svh,680px)]"
              art={<MotifArt name={s.id as MotifName} {...tone} className="order-first aspect-[5/4] w-full p-4 sm:p-6 lg:order-none lg:aspect-auto lg:h-full lg:min-h-0" />}>
              <p className="max-w-[30ch] text-xl leading-[1.16] font-semibold tracking-[-0.035em] text-pretty sm:text-[clamp(1.6rem,2.1vw,2.25rem)]">{s.summary}</p>
              <ul className="mt-6 max-w-[46ch] space-y-1.5 text-base leading-snug font-medium tracking-[-0.02em] opacity-80 sm:text-lg">{s.points.map((x) => <li key={x}>{x}</li>)}</ul>
              {s.proof && <Button href={`/work/${s.proof}`} variant="line" className="mt-7">See it in {getProject(s.proof)!.name}</Button>}
            </PileCard>
          ); })}
        </CardPile>
      </section>
      <section className="wide pb-28 sm:pb-44" aria-labelledby="check-title">
        <h2 id="check-title" className="title">Is it time?</h2>
        <SelfCheck />
      </section>
      <section className="wide pb-28 sm:pb-44" aria-labelledby="cost-title">
        <h2 id="cost-title" className="title max-w-[15ch]">What does copy and paste cost you?</h2>
        <CopyCost />
      </section>
      <section className="wide pb-28 sm:pb-44" aria-labelledby="buy-title">
        <h2 id="buy-title" className="title">Buy it or build it?</h2>
        <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-2 lg:gap-12">
          {BUY_OR_BUILD.map((x) => (
            <div key={x.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-3xl leading-none font-bold tracking-[-0.05em] sm:text-5xl">{x.title}</h3>
              <ul className="mt-8 text-xl leading-snug font-medium tracking-[-0.02em] text-ink/70 sm:text-2xl">{x.points.map((p) => <li key={p} className="border-t border-ink/15 py-4 text-pretty">{p}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <section className="wide pb-28 sm:pb-44" aria-labelledby="start-title">
        <h2 id="start-title" className="title">Start small.</h2>
        <p className="say mt-6 max-w-[30ch]">Four first projects, with a price to start from.</p>
        <ul className="mt-12 border-t border-ink/15 sm:mt-16">
          {SERVICES.map(({ start }) => start && (
            <li key={start.name} className="border-b border-ink/15">
              <div className="reveal grid gap-3 py-7 sm:py-9 lg:grid-cols-[1.2fr_1.2fr_auto] lg:items-baseline lg:gap-12">
                <h3 className="text-3xl leading-none font-bold tracking-[-0.05em] sm:text-4xl">{start.name}</h3>
                <p className="max-w-[42ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{start.body}</p>
                <p className="text-3xl leading-none font-bold tracking-[-0.05em] sm:text-4xl lg:min-w-[6.5em] lg:text-right">{start.price}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-6 sm:mt-20 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
          <h3 className="text-3xl leading-none font-bold tracking-[-0.05em] sm:text-4xl">Always included</h3>
          <ul className="grid gap-x-12 text-xl leading-snug font-medium tracking-[-0.02em] text-ink/70 sm:grid-cols-2">{INCLUDED.map((x) => <li key={x} className="border-t border-ink/15 py-4">{x}</li>)}</ul>
        </div>
      </section>
      <Cta title="Not sure what you need?" body="The first call is free. Tell us what isn’t working, and we’ll work out the rest together." />
    </>
  );
}
