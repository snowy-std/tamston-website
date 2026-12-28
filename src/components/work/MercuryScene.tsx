"use client";

import { useRef } from "react";
import gsap from "gsap";
import { STAGE, useScene } from "./useScene";

// Minutes from the moment the task was assigned, as in Mercury's own demo data.
const ROUNDS = [
  { name: "Original round", from: 5, len: 45, why: "First version", tone: "#14161a" },
  { name: "Revision 1", from: 70, len: 20, why: "Thread colours are off. Designer mistake", tone: "#c98a1b" },
  { name: "Revision 2", from: 195, len: 15, why: "Client wants navy instead of black. Client change", tone: "#a11d20" },
];
const SPAN = 215;
const clock = (min: number) => `${Math.floor(min / 60)}:${String(Math.floor(min % 60)).padStart(2, "0")}:${String(Math.floor((min * 60) % 60)).padStart(2, "0")}`;

export function MercuryScene({ heading }: { heading: React.ReactNode }) {
  const total = useRef<HTMLSpanElement>(null);
  const ref = useScene((tl) => {
    const n = { v: 0 };
    const show = () => { if (total.current) total.current.textContent = clock(n.v); };
    gsap.set("[data-bar]", { transformOrigin: "left" });
    show();
    ROUNDS.forEach((r, i) => {
      const at = r.from / 40, sum = ROUNDS.slice(0, i + 1).reduce((a, x) => a + x.len, 0);
      tl.from(`[data-row="${i}"]`, { opacity: 0.25, duration: 0.2 }, at)
        .from(`[data-bar="${i}"]`, { scaleX: 0, ease: "none", duration: r.len / 40 }, at)
        .to(n, { v: sum, ease: "none", duration: r.len / 40, onUpdate: show }, at);
    });
    tl.from("[data-head]", { left: "0%", ease: "none", duration: SPAN / 40 }, 0).to({}, { duration: 0.6 });
  });
  return (
    <div ref={ref}>
      <div className={STAGE}>
        <div className="wide">
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            {heading}
            <p className="lg:text-right">
              <span ref={total} className="block text-[clamp(4rem,11vw,9rem)] leading-none font-medium tracking-[-0.05em] tabular-nums">1:20:00</span>
              <span className="mt-2 block text-ink/60">time worked, out of 3 h 35 min since it was assigned</span>
            </p>
          </div>
          <div className="relative mt-12 border-t border-ink/15">
            <div data-head aria-hidden="true" className="absolute inset-y-0 left-full w-px bg-[#a11d20]" />
            {ROUNDS.map((r, i) => (
              <div key={r.name} data-row={i} className="grid gap-2 border-b border-ink/15 py-5">
                <div className="flex flex-wrap justify-between gap-x-6">
                  <p className="font-medium">{r.name} <span className="font-normal text-ink/60">{r.why}</span></p>
                  <p className="tabular-nums">{r.len} min</p>
                </div>
                <div className="relative h-9 bg-ink/[0.05]">
                  <div data-bar={i} className="absolute inset-y-0" style={{ left: `${(r.from / SPAN) * 100}%`, width: `${(r.len / SPAN) * 100}%`, backgroundColor: r.tone }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
