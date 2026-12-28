"use client";

import { useRef } from "react";
import gsap from "gsap";
import { STAGE, useScene } from "./useScene";

// Nexus CRM's starting rules that match this sample lead, and its own score bands.
const RULES: [string, string, number][] = [["Verified email present", "yara@oasislongevity.example", 10], ["Phone available", "+1 555 0127", 10], ["Decision maker identified", "Medical Director", 15], ["Target industry", "Medical clinic", 20], ["Target location", "Dubai, United Arab Emirates", 15], ["Website available", "oasislongevity.example", 10], ["Replied, interested", "Status: interested", 20]];
const band = (s: number) => (s >= 75 ? "Very hot" : s >= 50 ? "Hot" : s >= 25 ? "Warm" : "Cold");

export function NexusScene({ heading }: { heading: React.ReactNode }) {
  const num = useRef<HTMLSpanElement>(null), word = useRef<HTMLSpanElement>(null);
  const ref = useScene((tl) => {
    const n = { v: 0 };
    const show = () => { if (num.current && word.current) { num.current.textContent = String(Math.round(n.v)); word.current.textContent = band(Math.round(n.v)); } };
    let sum = 0;
    gsap.set("[data-fill]", { transformOrigin: "left" });
    show();
    RULES.forEach(([, , pts], i) => {
      sum += pts;
      tl.from(`[data-rule="${i}"]`, { opacity: 0.2, x: -14, duration: 0.5 }, i * 0.7)
        .to(n, { v: sum, duration: 0.5, ease: "none", onUpdate: show }, i * 0.7)
        .fromTo("[data-fill]", { scaleX: (sum - pts) / 100 }, { scaleX: sum / 100, duration: 0.5, ease: "none", immediateRender: i === 0 }, i * 0.7);
    });
    tl.to({}, { duration: 0.6 });
  });
  return (
    <div ref={ref}>
      <div className={STAGE}>
        <div className="wide grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            {heading}
            <p className="mt-10 flex items-end gap-5">
              <span ref={num} className="text-[clamp(6rem,15vw,13rem)] leading-[0.8] font-medium tracking-[-0.06em] tabular-nums">100</span>
              <span ref={word} className="pb-1 text-2xl font-medium text-[#2563eb]">Very hot</span>
            </p>
            <div className="mt-8 h-1.5 bg-ink/10"><div data-fill className="h-full bg-[#2563eb]" /></div>
          </div>
          <div className="self-center">
            <p className="text-xl font-medium tracking-[-0.02em]">Oasis Longevity <span className="font-normal text-ink/60">sample lead</span></p>
            <ol className="mt-4 border-t border-ink/15">
              {RULES.map(([rule, match, pts], i) => (
                <li key={rule} data-rule={i} className="grid grid-cols-[1fr_auto] gap-4 border-b border-ink/15 py-3">
                  <span><span className="font-medium">{rule}</span><span className="block text-sm break-words text-ink/60">{match}</span></span>
                  <span className="self-center text-xl font-medium tabular-nums">+{pts}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
