import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Faq } from "@/components/home/Faq";
import { Cta } from "@/components/shared/Cta";
import { ENGAGEMENT, PROCESS } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/process" },
  title: "Process",
  description: "Discover, design, build, launch, run: how a Tamston project works, what you receive at each stage, and how it’s priced.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader title="How a project" accent="actually works." lede="No black box. Every stage ends with something you can hold, and you decide whether to continue." />
      <section className="wrap pb-24 sm:pb-32" aria-label="Stages">
        <ol>
          {PROCESS.map((p, i) => (
            <li key={p.title} className="grid gap-6 border-t border-line py-12 lg:grid-cols-[0.2fr_1fr_1fr] lg:gap-16">
              <span className="font-mono text-sm text-signal-2">{i + 1}</span>
              <div>
                <h2 className="title-md">{p.title}</h2>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-dim">{p.body}</p>
              </div>
              <div>
                <p className="text-sm text-dim">You receive</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.outputs.map((o) => (
                    <li key={o} className="rounded-full px-3 py-1 text-sm ring-1 ring-line-strong">{o}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-paper py-24 text-ink sm:py-32" aria-labelledby="eng-title">
        <div className="wrap">
          <h2 id="eng-title" className="title-lg max-w-[18ch]">
            How engagements are <span className="accent text-ink/50">structured.</span>
          </h2>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {ENGAGEMENT.map((e) => (
              <article key={e.title} className={cn("flex flex-col rounded-3xl p-8 sm:p-10", e.featured ? "bg-ink text-fg" : "bg-white ring-1 ring-ink/10")}>
                <p className={cn("text-sm", e.featured ? "text-signal-2" : "text-signal")}>{e.step}</p>
                <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em]">{e.title}</h3>
                <p className={cn("mt-4 leading-relaxed", e.featured ? "text-fg/70" : "text-ink/65")}>{e.body}</p>
                <ul className="mt-8 space-y-3 border-t border-current/10 pt-6 text-[15px]">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Faq />
      <Cta />
    </>
  );
}
