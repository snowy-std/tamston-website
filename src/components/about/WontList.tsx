"use client";

import { motion, useReducedMotion } from "motion/react";
import { WONT } from "@/content/site";

/* Each refusal is struck through as it scrolls in: things crossed off the list. */
export function WontList() {
  const reduced = useReducedMotion();
  return (
    <ul className="mt-14 border-t border-ink/15">
      {WONT.map(([h, b], i) => (
        <li key={h} className="grid gap-4 border-b border-ink/15 py-9 sm:grid-cols-[1.25fr_0.75fr] sm:items-center sm:gap-12 sm:py-12">
          <motion.h3
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.1] font-medium tracking-[-0.04em]"
          >
            {h}
          </motion.h3>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="max-w-md text-lg leading-relaxed text-ink/65"
          >
            <span className="sr-only">We won’t. </span>{b}
          </motion.p>
        </li>
      ))}
    </ul>
  );
}
