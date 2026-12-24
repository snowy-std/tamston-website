import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Cta } from "@/components/shared/Cta";
import { SERVICES } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services",
  description: "Custom platforms, web apps and SaaS, mobile apps, automation and AI, integrations, and data analytics, built by Tamston and owned by you.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="What we build," accent="end to end." lede="Six kinds of software, usually combined into one system. We take each from first sketch to production, then keep it running." />
      <section className="wrap" aria-label="Service details">
        {SERVICES.map((s) => (
          <article key={s.id} id={s.id} className="grid scroll-mt-24 gap-8 border-t border-line py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="title-md">{s.name}</h2>
            </div>
            <div>
              <p className="text-xl leading-relaxed text-fg/90">{s.summary}</p>
              <ul className="mt-6 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-dim">
                    <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
      <Cta title="Not sure what" accent="you need?" body="That’s what discovery is for. Tell us what isn’t working and we’ll work out the shape of it together." />
    </>
  );
}
