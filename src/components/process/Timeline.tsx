"use client";

import { motion, useReducedMotion } from "motion/react";
import { PROCESS } from "@/content/site";

/** First and last week of each step in the example. The sixth column is "after". */
const WEEKS = [[1, 1], [1, 2], [2, 4], [5, 5], [6, 6]];

/** The whole project on one calendar. Each step links to its card further down. */
export function Timeline() {
  const reduced = useReducedMotion();
  return (
    <div className="mt-16 sm:mt-24">
      <div aria-hidden="true" className="grid grid-cols-6 text-sm font-semibold tracking-[-0.02em] text-dim sm:text-lg lg:ml-[34%]">
        {[1, 2, 3, 4, 5].map((w) => <span key={w}><span className="max-sm:hidden">Week </span>{w}</span>)}<span>After</span>
      </div>
      <ol className="mt-3 border-t border-ink/15">
        {PROCESS.map((p, i) => { const [from, to] = WEEKS[i]; return (
          <li key={p.title} className="border-b border-ink/15">
            <a href={`#${p.title.toLowerCase()}`} className="group grid gap-3 py-4 sm:py-5 lg:grid-cols-[34fr_66fr] lg:items-center lg:gap-0">
              <span className="flex flex-wrap items-baseline gap-x-3 lg:block">
                <span className="text-2xl leading-tight font-bold tracking-[-0.05em] group-hover:text-signal sm:text-4xl">{p.title}</span>
                <span className="text-base font-medium tracking-[-0.02em] text-dim sm:text-lg lg:mt-0.5 lg:block">{p.short}</span>
              </span>
              <span className="grid h-7 grid-cols-6 sm:h-10">
                <span className="sr-only">{from === 6 ? "After launch." : from === to ? `Week ${from}.` : `Weeks ${from} to ${to}.`}</span>
                <motion.span aria-hidden="true" initial={{ clipPath: "inset(0% 100% 0% 0% round 6px)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0% round 6px)" }} viewport={{ once: true }} transition={reduced ? { duration: 0 } : { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.65, 0, 0.35, 1] }}
                  className={from === 6 ? "bg-gradient-to-r from-signal to-signal/10" : "bg-signal"} style={{ gridColumn: `${from} / ${to + 1}` }} />
              </span>
            </a>
          </li>
        ); })}
      </ol>
      <p className="mt-4 text-base font-medium tracking-[-0.02em] text-dim sm:text-lg">An example: one spreadsheet, turned into one app. Your project gets its own dates.</p>
    </div>
  );
}
