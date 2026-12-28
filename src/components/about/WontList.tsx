"use client";

import { motion, useReducedMotion } from "motion/react";
import { WONT } from "@/content/site";

/* Each refusal is crossed out as it scrolls in: things off the list for good. */
export function WontList() {
  const reduced = useReducedMotion();
  return (
    <ul className="mt-12 border-t border-ink/15 sm:mt-16">
      {WONT.map(([h, b]) => (
        <li key={h} className="grid gap-5 border-b border-ink/15 py-8 sm:py-12 lg:grid-cols-[2fr_1fr] lg:items-center lg:gap-12">
          <h3 className="title">
            {/* A background line follows the words when they wrap. */}
            <motion.span initial={{ backgroundSize: "0% 0.09em" }} whileInView={{ backgroundSize: "100% 0.09em" }} viewport={{ once: true, amount: 0.9 }} transition={reduced ? { duration: 0 } : { duration: 0.8, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
              className="bg-[linear-gradient(#2f4fe6,#2f4fe6)] bg-[position:0_58%] bg-no-repeat">
              <span className="sr-only">We won’t: </span>{h}
            </motion.span>
          </h3>
          <p className="max-w-[34ch] text-xl leading-snug font-semibold tracking-[-0.03em] text-pretty">{b}</p>
        </li>
      ))}
    </ul>
  );
}
