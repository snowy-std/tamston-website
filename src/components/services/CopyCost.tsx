"use client";

import { useState } from "react";

const DAYS = 5 * 48, WEEK = 40;

/** A year of copying by hand, worked out from two sliders. Plain multiplication; the assumptions are printed underneath. */
export function CopyCost() {
  const [people, setPeople] = useState(3), [hours, setHours] = useState(1);
  const year = people * hours * DAYS, weeks = Math.round(year / WEEK);
  const slider = "mt-5 h-6 w-full cursor-pointer accent-signal", value = "text-3xl leading-none font-bold tracking-[-0.05em] tabular-nums sm:text-4xl";
  return (
    <div className="mt-12 grid gap-14 sm:mt-16 lg:grid-cols-[1fr_1.35fr] lg:items-end lg:gap-20">
      <div className="space-y-10">
        <label className="block">
          <span className="flex items-baseline justify-between gap-6 text-xl font-semibold tracking-[-0.03em]">People who copy things by hand <span className={value}>{people}</span></span>
          <input type="range" min={1} max={20} value={people} onChange={(e) => setPeople(+e.target.value)} className={slider} />
        </label>
        <label className="block">
          <span className="flex items-baseline justify-between gap-6 text-xl font-semibold tracking-[-0.03em]">Hours a day, each <span className={value}>{hours}</span></span>
          <input type="range" min={0.5} max={6} step={0.5} value={hours} onChange={(e) => setHours(+e.target.value)} className={slider} />
        </label>
      </div>
      <div>
        <p aria-live="polite">
          <span className="block text-[clamp(5rem,15vw,18rem)] leading-[0.8] font-bold tracking-[-0.07em] text-signal tabular-nums">{year.toLocaleString("en-GB")}</span>
          <span className="say mt-6 block max-w-[26ch] sm:mt-9">hours a year. That’s {weeks} full working {weeks === 1 ? "week" : "weeks"} of copy and paste.</span>
        </p>
        <p className="mt-4 text-base font-medium tracking-[-0.02em] text-dim">Counted as 5 days a week, 48 weeks a year. A working week is 40 hours.</p>
      </div>
    </div>
  );
}
