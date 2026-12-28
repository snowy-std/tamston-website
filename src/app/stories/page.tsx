import type { Metadata } from "next";
import { Button } from "@/components/shared/Button";
import { Cta } from "@/components/shared/Cta";
import { MotifArt } from "@/components/shared/Motif";
import { PageHeader } from "@/components/shared/PageHeader";
import { Rows } from "@/components/shared/Rows";
import { StoryWall } from "@/components/stories/StoryWall";
import { ProjectBanner } from "@/components/work/parts";
import { SITE } from "@/content/site";
import { QUESTIONS, STORIES } from "@/content/stories";
import { getProject } from "@/content/work";

export const metadata: Metadata = {
  alternates: { canonical: "/stories" },
  title: "Stories",
  description: "Tamston’s clients on video, in their own words: what was broken, what working with us was like, and what changed.",
};

export default function StoriesPage() {
  return (
    <>
      <PageHeader title="On record." lede="This page belongs to our clients. Their faces and their words, on video." />
      <section className="wide pt-14 sm:pt-20" aria-label="Client films">
        {STORIES.length ? <StoryWall stories={STORIES} /> : (
          <div className="flex flex-col overflow-clip rounded-lg bg-ink p-6 text-white sm:p-10 lg:min-h-[min(82svh,860px)]">
            <MotifArt name="chair" bg="#121316" a="#ffd35c" b="#7f95ff" className="mx-auto aspect-[5/4] w-full min-h-0 max-w-[620px] flex-1" />
            <div className="mt-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <h2 className="title">This chair is saved.</h2>
              <p className="max-w-[32ch] text-xl leading-snug font-semibold tracking-[-0.03em] text-pretty">The first client film goes here. Until then it stays empty, because we won’t put an actor in it.</p>
            </div>
          </div>
        )}
      </section>
      <section className="wide pt-28 sm:pt-44" aria-labelledby="ask-title">
        <h2 id="ask-title" className="title max-w-[12ch]">Three questions. Honest answers.</h2>
        <Rows items={QUESTIONS} />
      </section>
      <section className="wide pt-28 sm:pt-44" aria-labelledby="try-title">
        <h2 id="try-title" className="title max-w-[13ch] pb-12 sm:pb-16">Or judge the work yourself.</h2>
        <ProjectBanner project={getProject("kestrel")!} />
      </section>
      <section className="wide flex flex-col justify-between gap-10 py-28 sm:py-44 lg:flex-row lg:items-end" aria-labelledby="client-title">
        <div>
          <h2 id="client-title" className="title">Worked with us?</h2>
          <p className="say mt-6 max-w-[30ch]">Two minutes on your phone is plenty. We add the subtitles, and nothing goes up until you say yes.</p>
        </div>
        <Button href={`mailto:${SITE.email}?subject=${encodeURIComponent("My Tamston story")}`} className="self-start lg:self-end">Tell your story</Button>
      </section>
      <Cta />
    </>
  );
}
