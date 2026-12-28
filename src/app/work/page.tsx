import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SplitText from "@/components/reactbits/SplitText";
import { MarkTile, ProjectBanner } from "@/components/work/parts";
import { Cta } from "@/components/shared/Cta";
import { PROJECTS } from "@/content/work";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Software built by Tamston for shipping, repairs, design, sales and planning. Simple stories you can watch.",
};

export default function WorkPage() {
  return (
    <div className="bg-white text-ink">
      <section className="wide pt-28 sm:pt-36">
        <h1 className="text-[clamp(5.2rem,22.5vw,27rem)] leading-[0.84] -ml-[0.02em] font-bold tracking-[-0.03em]">
          <SplitText text="Shipped." tag="span" splitType="words" effect="rise" trigger="load" mask textAlign="left" />
        </h1>
        <p className="say mt-6 max-w-[27ch] sm:mt-10">Dull, expensive problems, solved. Watch each one work.</p>
        <nav aria-label="Projects" className="mt-20 grid grid-cols-2 gap-2 sm:mt-24 lg:grid-cols-4">
          {PROJECTS.map((p) => <MarkTile key={p.slug} project={p} />)}
          {/* Six projects leave two places in the second row of four. */}
          <Link href="/contact" className="col-span-2 flex min-h-44 flex-col justify-between rounded-lg bg-signal p-5 text-white transition-colors hover:bg-ink sm:p-8">
            <ArrowRight aria-hidden="true" className="size-8 self-end sm:size-12" />
            <span className="title">Yours next?</span>
          </Link>
        </nav>
      </section>
      <section className="wide space-y-2 pt-24 pb-2 sm:pt-32" aria-label="Case studies">
        {PROJECTS.map((p) => <ProjectBanner key={p.slug} project={p} />)}
      </section>
      <Cta />
    </div>
  );
}
