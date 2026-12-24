import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { Cta } from "@/components/shared/Cta";
import { SITE } from "@/content/site";
import { WontList } from "@/components/about/WontList";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: "Tamston is a software engineering studio based in Pakistan, building custom software for growing companies, working with teams in the UK, Europe and the US.",
};

const FACTS = [
  ["Based in", SITE.base],
  ["Works with", "Growing companies in the US, UK and Europe"],
  ["Working hours", SITE.hours],
  ["Every project starts with", "A fixed-price discovery"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="A studio built for the" accent="in-between." lede="Off-the-shelf software covers the average business. Big consultancies serve big companies. We build for the companies in between." />
      <section className="wrap pb-24 sm:pb-32" aria-label="Facts">
        <dl className="grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2">
          {FACTS.map(([k, v]) => (
            <div key={k} className="bg-night p-8 sm:p-10">
              <dt className="text-sm text-dim">{k}</dt>
              <dd className="mt-3 text-2xl font-medium tracking-[-0.02em]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="bg-paper py-24 text-ink sm:py-32" aria-labelledby="wont-title">
        <div className="wrap">
          <h2 id="wont-title" className="title-lg">
            What we <span className="accent text-ink/50">won’t do.</span>
          </h2>
          <WontList />
        </div>
      </section>
      <Cta title="Judge us on a" accent="discovery." body="It’s the smallest piece of work we do, and it shows you exactly how we think." />
    </>
  );
}
