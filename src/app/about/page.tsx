import type { Metadata } from "next";
import { Between } from "@/components/about/Between";
import { Team } from "@/components/about/Team";
import { WontList } from "@/components/about/WontList";
import { Cta } from "@/components/shared/Cta";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: "Meet Tamston: a small team in Pakistan building custom software for growing companies in the UK, Europe and the US.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Build together." lede="We’re a small team in Pakistan. You bring the mess, we bring the software." />
      <Team />
      <Between />
      <section className="wide pb-24 sm:pb-36" aria-labelledby="wont-title">
        <h2 id="wont-title" className="title">What we won’t do.</h2>
        <WontList />
      </section>
      <Cta />
    </>
  );
}
