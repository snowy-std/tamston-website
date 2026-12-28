import { Button } from "@/components/shared/Button";
import { MotifArt } from "@/components/shared/Motif";
import { OFFER } from "@/content/site";

/* The main offer: one spreadsheet becomes one web app. */
export function Offer() {
  return (
    <section aria-labelledby="offer-title" className="wide pt-24 sm:pt-36">
      <div className="overflow-clip rounded-lg bg-[#dfe5ff] text-ink">
        <div className="grid lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-between gap-10 p-6 sm:p-10">
            <h2 id="offer-title" className="title">{OFFER.title}</h2>
            <p className="max-w-[30ch] text-xl leading-snug font-semibold tracking-[-0.03em] text-pretty sm:text-2xl">{OFFER.body}</p>
          </div>
          <MotifArt name="sheet" bg="#dfe5ff" a="#2f4fe6" b="#fff" className="order-first aspect-[5/4] w-full p-4 sm:p-8 lg:order-none" />
        </div>
        <div className="mx-6 grid gap-10 border-t border-ink/20 py-8 sm:mx-10 sm:py-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.02em]">What you get</h3>
            <ul className="mt-3 max-w-[34ch] text-lg font-semibold tracking-[-0.02em] sm:text-xl">
              {OFFER.points.map((x) => <li key={x} className="border-b border-ink/20 py-2.5">{x}</li>)}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="title">{OFFER.price}</p>
              <p className="mt-3 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{OFFER.time}</p>
              <p className="mt-4 max-w-[44ch] text-lg leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/75">{OFFER.scope}</p>
            </div>
            <Button href="/contact" className="self-start">Book a free 30-minute call</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
