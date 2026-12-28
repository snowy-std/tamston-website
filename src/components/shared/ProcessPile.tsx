import { CardPile, PileCard } from "@/components/shared/CardPile";
import { MotifArt, type MotifName } from "@/components/shared/Motif";
import { PROCESS } from "@/content/site";
import { TONES } from "@/lib/tones";

const STAGES: MotifName[] = ["discover", "design", "build", "launch", "run"];

/** The five steps: a headline waits in the middle of the screen while the cards land on it. Home and Process use it. */
export function ProcessPile({ className }: { className?: string }) {
  return (
    <section className={className} aria-labelledby="stages-title">
      <div className="sticky top-0 grid h-svh place-items-center motion-reduce:static motion-reduce:h-auto motion-reduce:pb-16">
        <h2 id="stages-title" className="max-w-[9ch] text-center text-[clamp(3.6rem,10vw,11rem)] leading-[0.88] font-bold tracking-[-0.06em]">Stop after any step.</h2>
      </div>
      <CardPile loose ids={PROCESS.map((p) => p.title.toLowerCase())} className="relative mx-auto lg:w-[86%]">
        {PROCESS.map((p, i) => (
          <PileCard key={p.title} n={i + 1} title={`${p.title}.`} tone={TONES[i]} className="lg:min-h-[min(72svh,640px)]"
            art={<MotifArt name={STAGES[i]} {...TONES[i]} className="order-first aspect-[5/4] w-full p-4 sm:p-6 lg:order-none lg:aspect-auto lg:h-full lg:min-h-0" />}>
            <p className="max-w-[27ch] text-[clamp(1.4rem,2vw,2.1rem)] leading-[1.14] font-semibold tracking-[-0.04em] text-pretty">{p.body}</p>
            <div className="mt-7 grid gap-x-10 gap-y-6 text-lg leading-snug font-semibold tracking-[-0.02em] xl:grid-cols-2">
              <div className="xl:order-last"><h3 className="text-base opacity-75">Your part</h3><p className="mt-2 max-w-[22ch] text-2xl leading-[1.08] font-bold tracking-[-0.045em] text-pretty">{p.you}</p></div>
              <div><h3 className="text-base opacity-75">You get</h3><ul className="mt-2 border-t border-current/25">{p.outputs.map((x) => <li key={x} className="border-b border-current/25 py-2">{x}</li>)}</ul></div>
            </div>
          </PileCard>
        ))}
      </CardPile>
    </section>
  );
}
