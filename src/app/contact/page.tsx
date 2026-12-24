import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { BriefForm } from "@/components/contact/BriefForm";
import { NEXT_STEPS, SITE } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Start a project",
  description: "Start a software project with Tamston. Tell us what isn’t working; every project begins with a fixed-price discovery you keep.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Tell us what" accent="isn’t working." lede="A few sentences is enough. We’ll ask for the rest." />
      <div className="wrap grid gap-12 pb-28 lg:grid-cols-[1.6fr_0.5fr] lg:gap-20">
        <BriefForm />
        <aside aria-labelledby="next-title" className="lg:pt-4">
          <h2 id="next-title" className="text-sm text-dim">What happens next</h2>
          <ol className="mt-6 space-y-7">
            {NEXT_STEPS.map(([h, b], i) => (
              <li key={h} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full font-mono text-xs text-signal ring-1 ring-line-strong">{i + 1}</span>
                <div>
                  <h3 className="font-medium">{h}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-dim">{b}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-line pt-6 text-sm leading-relaxed text-dim">Based in {SITE.base}. {SITE.hours}.</p>
        </aside>
      </div>
    </>
  );
}
