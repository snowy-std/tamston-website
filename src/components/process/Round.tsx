"use client";

import { motion, useReducedMotion } from "motion/react";
import { ROUND } from "@/content/site";

/** What two weeks of building look like: ten days, three of them yours. */
export function Round() {
  const reduced = useReducedMotion();
  return (
    <div className="mt-12 sm:mt-16">
      <div aria-hidden="true" className="grid grid-cols-10 gap-1 sm:gap-2">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="relative h-12 overflow-clip rounded-md bg-raised sm:h-20">
            {[0, 4, 9].includes(i) && <motion.span initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.8 }} transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 0.2 + i * 0.09, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 origin-bottom bg-signal" />}
            {[0, 4, 9].includes(i) && <span className="absolute inset-0 grid place-items-center text-lg font-bold tracking-[-0.04em] text-white sm:text-3xl">{i + 1}</span>}
          </span>
        ))}
      </div>
      <ol className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-3 lg:gap-12">
        {ROUND.map(([day, body]) => (
          <li key={day}>
            <h3 className="text-4xl leading-none font-bold tracking-[-0.055em] sm:text-5xl">{day}</h3>
            <p className="mt-3 max-w-[32ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
