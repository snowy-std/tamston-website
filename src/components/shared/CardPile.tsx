"use client";

import { Children, Fragment, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADER = 88, GAP = 110, LEAN = [0, -0.6, 0.7, -0.5, 0.6];

/**
 * Cards that pile up while the page scrolls: each one lands on the last.
 * `step` leaves an edge of every earlier card showing; `loose` drops them in the middle at slightly different angles.
 */
export function CardPile({ children, ids, step = 0, loose = false, className }: { children: ReactNode; ids?: string[]; step?: number; loose?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null), cards = Children.toArray(children), n = cards.length;

  useGSAP(() => {
    const q = gsap.utils.selector(ref), slots = q("[data-slot]"), marks = q("[data-mark]"), tilts = q("[data-tilt]"), shades = q("[data-shade]"), tops: number[] = [];
    // A card taller than the screen stops higher up, so its last line is still seen before the next one covers it.
    const measure = () => slots.forEach((s, i) => {
      const room = innerHeight - s.offsetHeight;
      tops[i] = Math.round(Math.min(loose ? Math.max(HEADER, room / 2 + 30) : HEADER + i * step, room - 12));
      s.style.top = `${tops[i]}px`; marks[i].style.scrollMarginTop = `${Math.max(HEADER, tops[i])}px`;
    });
    measure();
    ScrollTrigger.addEventListener("refreshInit", measure);
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      marks.forEach((trigger, i) => {
        const land = () => `top ${tops[i]}px`;
        if (loose && i) gsap.fromTo(tilts[i], { rotation: 0 }, { rotation: LEAN[i % LEAN.length] * (innerWidth < 640 ? 0.6 : 1), ease: "none", scrollTrigger: { trigger, start: () => `top ${tops[i] + 340}px`, end: land, scrub: true } });
        if (i) gsap.fromTo(shades[i - 1], { opacity: 0 }, { opacity: 0.32, ease: "none", scrollTrigger: { trigger, start: "top 85%", end: land, scrub: true } });
      });
    });
    return () => ScrollTrigger.removeEventListener("refreshInit", measure);
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {cards.map((card, i) => (
        <Fragment key={i}>
          {i > 0 && <div aria-hidden="true" style={{ height: GAP - (n - i) * step }} />}
          {/* The link target stays in the page's flow; a stuck card can't be scrolled to. */}
          <div data-mark id={ids?.[i]} />
          <div data-slot className="sticky motion-reduce:static" style={{ top: HEADER + i * step, marginBottom: (n - 1 - i) * step }}>
            <div data-tilt><div className="relative overflow-clip rounded-lg">{card}<div data-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" /></div></div>
          </div>
        </Fragment>
      ))}
      {/* Holds the finished pile for a moment before the page moves on. */}
      <div aria-hidden="true" className="h-[22svh] motion-reduce:hidden" />
    </div>
  );
}

/** The inside of one card: words on the left, its moving picture on the right. */
export function PileCard({ n, title, tone, art, children, className }: { n: number; title: string; tone: { bg: string; ink: string }; art: ReactNode; children: ReactNode; className?: string }) {
  return (
    <article className={cn("grid lg:grid-cols-[1.15fr_1fr]", className)} style={{ backgroundColor: tone.bg, color: tone.ink }}>
      <div className="flex flex-col justify-between gap-8 p-6 sm:p-10">
        <div>
          <p aria-hidden="true" className="text-3xl leading-none font-bold tracking-[-0.05em] opacity-70 sm:text-4xl">{n}</p>
          <h2 className="mt-3 text-[clamp(2.8rem,5.6vw,6.25rem)] leading-[0.9] font-bold tracking-[-0.06em] text-balance">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
      {art}
    </article>
  );
}
