import SplitText from "@/components/reactbits/SplitText";
import { BriefForm } from "@/components/contact/BriefForm";
import { OneSystem, Services } from "@/components/home/Chapters";
import { Faq } from "@/components/home/Faq";
import { Offer } from "@/components/home/Offer";
import { Letter, Promises, StoriesTeaser } from "@/components/home/Pitch";
import { RoadFilm } from "@/components/home/RoadFilm";
import { Button } from "@/components/shared/Button";
import { ProcessPile } from "@/components/shared/ProcessPile";
import { ProjectBanner } from "@/components/work/parts";
import { STORIES } from "@/content/stories";
import { getProject } from "@/content/work";

function Opening() {
  return (
    <section aria-label="Introduction" className="pt-28 sm:pt-36">
      <div className="wide">
        <h1 className="text-[clamp(3rem,8.7vw,10.5rem)] leading-[0.9] font-bold tracking-[-0.055em]">
          <SplitText text="We build the road" tag="span" splitType="words" effect="rise" trigger="load" mask textAlign="left" className="lg:whitespace-nowrap" />{" "}
          <SplitText text="your business runs on." tag="span" splitType="words" effect="rise" trigger="load" mask textAlign="left" className="lg:whitespace-nowrap" />
        </h1>
        <div className="mt-6 flex flex-col justify-between gap-8 sm:mt-10 lg:flex-row lg:items-end">
          <p className="say max-w-[44ch]">You’ve outgrown the spreadsheets. We build the software that replaces them, and it’s yours from the first day.</p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button href="/contact">Book a free call</Button>
            <Button href="/work" variant="line">See our work</Button>
          </div>
        </div>
        <div className="mt-10 sm:mt-14"><RoadFilm /></div>
      </div>
    </section>
  );
}

function ShippedWork() {
  return (
    <section aria-labelledby="work-title" className="wide space-y-2 pt-24 sm:pt-36">
      <div className="flex flex-wrap items-end justify-between gap-6 pb-10 sm:pb-14">
        <h2 id="work-title" className="title">Shipped.</h2>
        <Button href="/work" variant="line">See all six</Button>
      </div>
      {["fernway", "kestrel", "nexus-crm"].map((slug) => <ProjectBanner key={slug} project={getProject(slug)!} />)}
    </section>
  );
}

/* The last call. */
function Brief() {
  return (
    <section aria-labelledby="brief-title" className="wide pb-24 sm:pb-32">
      <div className="rounded-lg bg-signal px-5 py-12 text-white sm:p-14">
        <h2 id="brief-title" className="title max-w-[14ch]">Tell us what’s broken. We’ll build the fix.</h2>
        <div className="mt-14 sm:mt-20"><BriefForm /></div>
      </div>
    </section>
  );
}

export function Film() {
  return (
    <>
      <Opening />
      <Letter />
      <Offer />
      <ShippedWork />
      <OneSystem />
      <Services />
      <ProcessPile className="wide relative" />
      <Promises />
      {STORIES.length > 0 && <StoriesTeaser />}
      <Faq />
      <Brief />
    </>
  );
}
