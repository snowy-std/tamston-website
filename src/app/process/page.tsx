import type { Metadata } from "next";
import { Round } from "@/components/process/Round";
import { Timeline } from "@/components/process/Timeline";
import { Cta } from "@/components/shared/Cta";
import { PageHeader } from "@/components/shared/PageHeader";
import { ProcessPile } from "@/components/shared/ProcessPile";
import { Rows } from "@/components/shared/Rows";
import { ENGAGEMENT, WHAT_IF } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/process" },
  title: "Process",
  description: "Discover, design, build, launch, run: how a Tamston project works, what you receive at each stage, and how it’s priced.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader title="Chill." lede="We’ve got this. Five steps, one at a time, and you see everything as it happens."><Timeline /></PageHeader>
      <ProcessPile className="wide relative pt-20 sm:pt-28" />
      <section className="wide pt-8 sm:pt-12" aria-labelledby="round-title">
        <h2 id="round-title" className="title max-w-[13ch]">What two weeks look like.</h2>
        <Round />
      </section>
      <section className="wide pt-28 sm:pt-44" aria-labelledby="eng-title">
        <h2 id="eng-title" className="title max-w-[14ch]">Pay for one step at a time.</h2>
        <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-3 lg:gap-12">
          {ENGAGEMENT.map((e) => (
            <article key={e.title} className="border-t-2 border-ink pt-5">
              <p className="text-lg font-semibold tracking-[-0.02em] text-dim">{e.step}: {e.title.toLowerCase()}</p>
              <h3 className="mt-2 text-[clamp(2.6rem,3.9vw,4.5rem)] leading-none font-bold tracking-[-0.06em]">{e.price}</h3>
              <p className="mt-6 max-w-[38ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty">{e.body}</p>
              <ul className="mt-6 text-lg font-medium tracking-[-0.02em] text-ink/70">
                {e.points.map((p) => <li key={p} className="border-t border-ink/15 py-2.5">{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section className="wide py-28 sm:py-44" aria-labelledby="if-title">
        <h2 id="if-title" className="title">But what if…</h2>
        <Rows items={WHAT_IF} />
      </section>
      <Cta />
    </>
  );
}
