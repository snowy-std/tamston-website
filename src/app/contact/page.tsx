import type { Metadata } from "next";
import { BriefForm } from "@/components/contact/BriefForm";
import { CallPlan } from "@/components/contact/CallPlan";
import { Clocks } from "@/components/shared/Clocks";
import { Rows } from "@/components/shared/Rows";
import { PageHeader } from "@/components/shared/PageHeader";
import { NEXT_STEPS } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Book a free call",
  description: "Tell Tamston what isn’t working and get a free 30-minute call. Every project begins with a fixed-price discovery you keep.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Let’s build what’s next." lede="Tell us what’s slowing you down. The first call is free." />
      <div className="wide pt-14 sm:pt-20">
        <div className="rounded-lg bg-signal p-6 py-12 text-white sm:p-14"><BriefForm /></div>
      </div>
      <section className="wide pt-28 sm:pt-44" aria-labelledby="call-title">
        <h2 id="call-title" className="title max-w-[12ch]">Thirty minutes. Zero sales pitch.</h2>
        <CallPlan />
      </section>
      <section className="wide pt-28 sm:pt-44" aria-labelledby="next-title">
        <h2 id="next-title" className="title">Then what?</h2>
        <Rows items={NEXT_STEPS} />
      </section>
      <section className="wide py-28 sm:py-44" aria-labelledby="time-title">
        <h2 id="time-title" className="title max-w-[13ch]">A good time to call?</h2>
        <Clocks />
      </section>
    </>
  );
}
