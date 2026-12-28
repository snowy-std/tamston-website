"use client";

import { motion, useReducedMotion } from "motion/react";
import { CALL } from "@/content/site";

/** The free call as one bar of thirty minutes, filled ten at a time. */
export function CallPlan() {
  const reduced = useReducedMotion();
  return (
    <ol className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-3 lg:gap-3">
      {CALL.map(([h, b], i) => (
        <li key={h}>
          <div aria-hidden="true" className="h-3 overflow-clip rounded-sm bg-raised"><motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={reduced ? { duration: 0 } : { duration: 0.7, delay: i * 0.6, ease: [0.65, 0, 0.35, 1] }} className="h-full origin-left bg-signal" /></div>
          <p className="mt-4 text-lg font-medium tracking-[-0.02em] text-dim">Minute {i * 10} to {(i + 1) * 10}</p>
          <h3 className="mt-6 text-[clamp(2.2rem,3.6vw,4rem)] leading-none font-bold tracking-[-0.055em] text-balance">{h}</h3>
          <p className="mt-4 max-w-[32ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{b}</p>
        </li>
      ))}
    </ol>
  );
}
