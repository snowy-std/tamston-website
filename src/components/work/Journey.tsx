"use client";

import { useRef } from "react";
import gsap from "gsap";
import { CalendarCheck, Phone, Scissors, Ship, Users, Wrench, type LucideIcon } from "lucide-react";
import { FEATURES } from "@/content/features";
import type { Project } from "@/content/work";
import { cn } from "@/lib/utils";
import { reel } from "./Features";
import { usePlay } from "@/lib/usePlay";

/** Which features the film visits, where each card stands (its centre, in em) and how the line between them looks. */
const ROUTES: Record<string, { icon: LucideIcon; stops: [feature: number, x: number, y: number][]; dash?: string; width: number }> = {
  fernway: { icon: Ship, dash: "1.4 1.2", width: 0.35, stops: [[0, 0, 0], [2, 37, -5], [3, 74, 0], [4, 74, 33], [5, 37, 38], [6, 0, 33]] },
  clinvolt: { icon: CalendarCheck, width: 0.5, stops: [[0, 0, 0], [1, 37, 9], [3, 0, 33], [4, 37, 42]] },
  kestrel: { icon: Wrench, width: 3.2, stops: [[0, 0, 0], [1, 38, 0], [2, 38, 35], [3, 0, 35]] },
  mercury: { icon: Scissors, dash: "0.9 0.7", width: 0.6, stops: [[0, 0, 0], [1, 36, 15], [2, 72, 0], [5, 72, 34]] },
  "nexus-crm": { icon: Phone, width: 0.5, stops: [[0, 0, 41], [1, 37, 33], [2, 0, 8], [6, 37, 0]] },
  "resource-allocation": { icon: Users, width: 0.5, stops: [[0, 0, 0], [1, 38, 0], [2, 19, 34]] },
};
const CARD = [30, 25], CORNER = [-13, -12.500];
/** Stage size in em. The type size follows the stage's width, so these hold on every screen. */
const WIDE = { w: 100 / 1.5, h: 100 / 1.5 / (16 / 8.4) }, SMALL = { w: 100 / 2.9, h: 100 / 2.9 / (4 / 3) };

/** A 2D film of one product: the camera goes from feature to feature, then steps back to show them all. */
export function Journey({ project: p, beside = false, className }: { project: Project; beside?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const route = ROUTES[p.slug], Icon = route.icon, at = route.stops, items = at.map(([i]) => FEATURES[p.slug][i]);
  const xs = at.map((s) => s[1]), ys = at.map((s) => s[2]);
  const x0 = Math.min(...xs) - CARD[0] / 2 - 2, y0 = Math.min(...ys) - CARD[1] / 2 - 3, w = Math.max(...xs) + CARD[0] / 2 + 2 - x0, h = Math.max(...ys) + CARD[1] / 2 + 3 - y0;
  const all = { x: x0 + w / 2, y: y0 + h / 2 }, fit = (s: typeof WIDE, part: number) => Math.min((s.w * part) / w, (s.h * 0.94) / h);
  const small = fit(SMALL, 0.95), wide = fit(WIDE, beside ? 0.6 : 0.92);
  const corner = at.map(([, x, y]) => [x + CORNER[0], y + CORNER[1]]);
  const paths = corner.slice(1).map(([x, y], i) => { const [a, b] = corner[i], m = (a + x) / 2; return Math.abs(x - a) < 2 ? `M${a} ${b}L${x} ${y}` : `M${a} ${b}C${m} ${b} ${m} ${y} ${x} ${y}`; });
  const view = (x: number, y: number, s: number | string) => `scale(${s}) translate(${-x}em, ${-y}em)`;

  usePlay(ref, (t, q, big) => {
      const near = big ? 1.17 : 1.04, world = q("[data-world]")[0], token = q("[data-token]")[0], cards = q("[data-card]"), lines = q("[data-line]") as unknown as SVGPathElement[];
      const cam = { x: at[0][1], y: at[0][2], s: near }, trip = { v: 0 }, lengths = lines.map((l) => l.getTotalLength());
      const draw = () => {
        world.style.transform = view(cam.x, cam.y, cam.s);
        const i = Math.min(lines.length - 1, Math.floor(trip.v)), o = lines[i].getPointAtLength((trip.v - i) * lengths[i]);
        token.style.transform = `translate(${o.x}em, ${o.y}em) translate(-50%, -50%)`;
      };
      t.eventCallback("onUpdate", draw);
      t.set(cam, { ...cam }, 0).set(trip, { v: 0 }, 0).fromTo(world, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0);
      let now = 0.2;
      items.forEach((f, i) => {
        if (i) {
          t.to(cam, { x: at[i][1], y: at[i][2], duration: 1.1, ease: "power3.inOut" }, now).to(trip, { v: i, duration: 1.1, ease: "power2.inOut" }, now)
            .to(cam, { s: near * 0.76, duration: 0.5, ease: "sine.inOut" }, now).to(cam, { s: near, duration: 0.6, ease: "power2.out" }, now + 0.5);
          now += 0.75;
        }
        const part = gsap.timeline({ defaults: { ease: "power3.out" } });
        reel(f).build(part, gsap.utils.selector(cards[i]), f as never);
        const long = part.duration() / 1.25;
        t.add(part.timeScale(1.25), now).to(cam, { s: near * 1.05, duration: Math.max(0.5, long - 0.2), ease: "none" }, now + 0.45);
        now += long + 0.75;
      });
      t.to(cam, { ...all, s: big ? wide : small, duration: 1.4, ease: "power3.inOut" }, now).to(world, { opacity: 0, duration: 0.4 }, now + 4.2);
      draw();
  });

  return (
    <div ref={ref} className={cn("@container relative overflow-clip", className)} style={{ backgroundColor: p.field, "--c": p.field, "--small": small, "--wide": wide } as React.CSSProperties}>
      <div role="img" aria-label={p.motion} className="aspect-[4/3] text-[2.9cqw] font-medium tracking-[-0.02em] text-ink lg:aspect-[16/8.4] lg:text-[1.5cqw]">
        <div data-world aria-hidden="true" className={cn("absolute top-1/2 left-1/2 origin-top-left [--s:var(--small)] lg:[--s:var(--wide)]", beside && "lg:left-[67%]")} style={{ transform: view(all.x, all.y, "var(--s)") }}>
          <svg viewBox={`${x0} ${y0} ${w} ${h}`} className="absolute max-w-none" style={{ left: `${x0}em`, top: `${y0}em`, width: `${w}em`, height: `${h}em` }} fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth={route.width} strokeDasharray={route.dash} strokeLinecap={route.dash ? "butt" : "round"}>
            {paths.map((d) => <path key={d} data-line d={d} />)}
            {route.width > 2 && paths.map((d) => <path key={`c${d}`} d={d} stroke={p.field} strokeOpacity="1" strokeWidth=".25" strokeDasharray="1.2 1.2" />)}
          </svg>
          {items.map((f, i) => (
            <div key={f.title} data-card className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col rounded-[.9em] bg-[#f0f0ec] p-[1.5em]" style={{ left: `${at[i][1]}em`, top: `${at[i][2]}em`, width: `${CARD[0]}em`, height: `${CARD[1]}em` }}>
              <p className="pl-[2.4em] text-[1.55em] leading-none font-bold tracking-[-0.05em]">{f.title}.</p>
              <div className="grid flex-1 items-center"><div>{reel(f).art(f as never)}</div></div>
            </div>
          ))}
          <span data-token className="absolute top-0 left-0 grid size-[4em] place-items-center rounded-full bg-white text-(--c) ring-[.35em] ring-(--c)" style={{ transform: `translate(${corner[0][0]}em, ${corner[0][1]}em) translate(-50%, -50%)` }}><Icon className="size-[2em]" strokeWidth={2.4} /></span>
        </div>
      </div>
    </div>
  );
}
