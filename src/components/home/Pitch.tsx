import { Mark } from "@/components/brand/Logo";
import { Button } from "@/components/shared/Button";
import { MotifArt } from "@/components/shared/Motif";
import { Rows } from "@/components/shared/Rows";
import { LETTER, PROMISES } from "@/content/site";

/* A short letter to the reader. */
export function Letter() {
  return (
    <section aria-label="A letter to business owners" className="wide grid gap-x-8 gap-y-8 pt-28 sm:pt-44 lg:grid-cols-[1fr_3fr]">
      <p className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl">Dear business owner,</p>
      <div className="space-y-[0.7em] text-[clamp(1.9rem,4vw,4.4rem)] leading-[1.05] font-bold tracking-[-0.05em]">
        {LETTER.body.map((p) => <p key={p} className="reveal max-w-[24ch] text-pretty">{p}</p>)}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-6 pt-4 text-xl leading-snug font-semibold tracking-[-0.03em] sm:text-2xl">
          <Mark plain className="h-9" />
          <p className="max-w-[36ch] text-pretty"><span className="font-bold">PS.</span> {LETTER.ps}</p>
        </div>
      </div>
    </section>
  );
}

/* What a client can hold us to. */
export function Promises() {
  return (
    <section aria-labelledby="promise-title" className="wide pt-24 sm:pt-36">
      <h2 id="promise-title" className="title">Hold us to it.</h2>
      <Rows items={PROMISES} />
    </section>
  );
}

/* The way in to the Stories page. */
export function StoriesTeaser() {
  return (
    <section aria-labelledby="stories-title" className="wide pt-24 sm:pt-36">
      <div className="grid overflow-clip rounded-lg bg-ink text-white lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 p-6 sm:p-10">
          <h2 id="stories-title" className="title">Don’t take our word for it.</h2>
          <div>
            <p className="max-w-[32ch] text-xl leading-snug font-semibold tracking-[-0.03em] text-pretty sm:text-2xl">Our clients get a page of their own, on video. We don’t write their lines.</p>
            <Button href="/stories" className="mt-7 bg-white text-ink hover:bg-white/85">Go to Stories</Button>
          </div>
        </div>
        <MotifArt name="chair" bg="#121316" a="#ffd35c" b="#7f95ff" className="order-first aspect-[5/4] w-full p-4 sm:p-8 lg:order-none" />
      </div>
    </section>
  );
}
