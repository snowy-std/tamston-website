import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Q = (s: string) => HTMLElement[];

/** Loops a timeline while its element is on screen. With reduced motion nothing runs, so the markup must show the finished picture. */
export function usePlay(ref: RefObject<HTMLElement | null>, build: (t: gsap.core.Timeline, q: Q, big: boolean) => void) {
  useGSAP(() => {
    gsap.matchMedia().add({ move: "(prefers-reduced-motion: no-preference)", big: "(min-width: 1024px)" }, (c) => {
      if (!c.conditions?.move) return;
      const t = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power3.out" } });
      build(t, gsap.utils.selector(ref), !!c.conditions.big);
      ScrollTrigger.create({ trigger: ref.current, start: "top 92%", end: "bottom 5%", onToggle: (s) => { if (s.isActive) t.play(); else t.pause(); } });
    });
  }, { scope: ref });
}
