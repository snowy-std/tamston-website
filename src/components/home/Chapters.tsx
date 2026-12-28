"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BrandT } from "@/components/home/BrandT";
import { pill } from "@/components/shared/Button";
import { MotifArt, type MotifName } from "@/components/shared/Motif";
import { SERVICES } from "@/content/site";
import { TONES } from "@/lib/tones";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Full-colour brand logos (gilbarbara/logos, CC0) served from /public/logos, with their place on the stage in %.
const TOOLS: [string, number, number][] = [["google-gmail", 13, 24], ["shopify", 31, 15], ["salesforce", 52, 19], ["whatsapp-icon", 71, 14], ["slack-icon", 88, 25], ["mailchimp-freddie", 93, 51], ["xero", 86, 78], ["stripe", 67, 87], ["notion-icon", 48, 82], ["airtable", 29, 88], ["hubspot", 12, 76], ["trello", 7, 49]];

/* Chapter: loose tools drift apart, then fly together and become the T: one system. */
export function OneSystem() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(ref), stage = q("[data-stage]")[0], tools = q("[data-tool]");
      q("[data-drift]").forEach((e, i) => gsap.to(e, { x: i % 2 ? 14 : -14, y: i % 3 ? -16 : 16, rotation: i % 2 ? 6 : -6, duration: 2.4 + (i % 4) * 0.5, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true } })
        .to(q("[data-before]"), { opacity: 0, y: -40, duration: 0.8 }, 1)
        .to(tools, { x: (_, e) => stage.clientWidth * 0.5 - (e.offsetLeft + e.offsetWidth / 2), y: (_, e) => stage.clientHeight * 0.3 - (e.offsetTop + e.offsetHeight / 2), scale: 0.2, stagger: 0.06, duration: 1.3, ease: "power2.in" }, 1.1)
        .to(tools, { opacity: 0, stagger: 0.06, duration: 0.2 }, 2.25)
        .set(q("[data-after]"), { opacity: 1 }, 2)
        .fromTo(q("[data-tline]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: { each: 0.03, from: "end" }, ease: "power1.inOut" }, 2.1)
        .from(q("[data-say]"), { opacity: 0, y: 50, duration: 0.7, stagger: 0.2 }, 2.8)
        .to({}, { duration: 0.8 });
    });
  }, { scope: ref });

  const big = "text-[clamp(2.6rem,5.4vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.055em] text-balance", panel = "absolute inset-0 motion-reduce:relative motion-reduce:h-svh";
  return (
    <section ref={ref} aria-label="One system" className="relative h-[250svh] motion-reduce:h-auto">
      <div data-stage className="sticky top-0 h-svh overflow-hidden text-center motion-reduce:static motion-reduce:h-auto">
        <div className={panel}>
          {TOOLS.map(([n, x, y], i) => (
            <span key={n} data-tool aria-hidden="true" className={cn("absolute -mt-7 -ml-7 size-14 sm:-mt-10 sm:-ml-10 sm:size-20", (i === 5 || i === 11) && "max-md:hidden")} style={{ left: `${x}%`, top: `${y}%` }}>
              <span data-drift className="grid size-full place-items-center rounded-lg bg-panel p-3 sm:p-5"><img src={`/logos/${n}.svg`} alt="" className="size-full object-contain" /></span>
            </span>
          ))}
          <div data-before className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h2 className={cn(big, "max-w-[13ch]")}>Ready-made tools get a business started. Then it outgrows them.</h2>
            <p className="mt-6 max-w-[34ch] text-xl leading-snug font-semibold tracking-[-0.03em] sm:text-2xl">So the same order gets typed into three places, and somebody still gets it wrong.</p>
          </div>
        </div>
        <div data-after className={cn(panel, "opacity-0 motion-reduce:opacity-100")}>
          <BrandT />
          <div className="absolute inset-x-0 top-[56%] flex flex-col items-center px-4">
            <p data-say className={cn(big, "max-w-[13ch]")}>We turn it into one system.</p>
            <p data-say className="mt-6 max-w-[34ch] text-xl leading-snug font-semibold tracking-[-0.03em] sm:text-2xl">You type it once. Everyone sees it. And it fits how you work.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Chapter: what we build. Pick a problem on the left, watch the fix on the right. */
export function Services() {
  const [id, setId] = useState(SERVICES[0].id);
  const s = SERVICES.find((x) => x.id === id)!, tone = TONES[SERVICES.indexOf(s) % TONES.length];
  return (
    <section aria-labelledby="build-title" className="wide py-24 sm:py-36">
      <h2 id="build-title" className="title">Pick your headache.</h2>
      <div className="mt-12 grid gap-2 sm:mt-16 lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col justify-between gap-10 rounded-lg bg-panel p-5 sm:p-8">
          <ul>
            {SERVICES.map((x) => (
              <li key={x.id}>
                <button type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} className={cn("w-full py-2 text-left text-[clamp(1.7rem,2.9vw,3.2rem)] leading-none font-bold tracking-[-0.055em] transition-opacity duration-300 hover:opacity-100", x.id === id ? "opacity-100" : "opacity-35")}>
                  {x.pain}
                </button>
              </li>
            ))}
          </ul>
          <div aria-live="polite">
            <h3 className="text-2xl font-bold tracking-[-0.04em]">{s.name}.</h3>
            <p className="mt-2 max-w-[38ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70 lg:min-h-[6.9em]">{s.summary}</p>
            <Link href={`/services#${s.id}`} className={cn(pill, "mt-5 bg-ink text-white hover:bg-ink/80")}>See how we fix it</Link>
          </div>
        </div>
        <div className="grid min-w-0 place-items-center overflow-clip rounded-lg p-6 transition-colors duration-500 sm:p-12 lg:min-h-[680px]" style={{ backgroundColor: tone.bg, color: tone.ink }}><MotifArt key={id} name={id as MotifName} {...tone} className="aspect-[5/4] w-full max-w-[760px]" /></div>
      </div>
    </section>
  );
}
