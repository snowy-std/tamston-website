"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/shared/Button";
import { SIGNS } from "@/content/site";
import { cn } from "@/lib/utils";

const ANSWERS: [string, string][] = [
  ["Tick what sounds like you.", "Six small things that tell you a lot."],
  ["Keep the spreadsheet.", "You’re doing fine. Fix that one thing and save your money."],
  ["It’s starting to cost you.", "One small system could probably fix this. Worth thirty minutes?"],
  ["It’s time.", "Your business has outgrown its tools. Let’s talk about what to fix first."],
];

/** Six statements to tick, and an honest answer that includes "don't buy anything". */
export function SelfCheck() {
  const [on, setOn] = useState<string[]>([]);
  const level = on.length === 0 ? 0 : on.length === 1 ? 1 : on.length < 4 ? 2 : 3, [title, body] = ANSWERS[level];
  return (
    <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <ul className="border-t border-ink/15">
        {SIGNS.map((s) => { const yes = on.includes(s); return (
          <li key={s} className="border-b border-ink/15">
            <label className="flex cursor-pointer items-center gap-5 py-4 text-xl leading-snug font-semibold tracking-[-0.03em] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal sm:py-5 sm:text-3xl">
              <input type="checkbox" className="sr-only" checked={yes} onChange={() => setOn(yes ? on.filter((x) => x !== s) : [...on, s])} />
              <span aria-hidden="true" className={cn("grid size-8 shrink-0 place-items-center rounded-md ring-2 transition-colors ring-inset sm:size-9", yes ? "bg-signal text-white ring-signal" : "text-transparent ring-ink/25")}><Check className="size-5" strokeWidth={3} /></span>
              {s}
            </label>
          </li>
        ); })}
      </ul>
      <div className="self-start lg:sticky lg:top-28 lg:min-h-[320px]">
        <div aria-live="polite">
          <p className="text-lg font-medium tracking-[-0.02em] text-dim">{on.length} of {SIGNS.length}</p>
          <p className={cn("title mt-3", level > 1 && "text-signal")}>{title}</p>
          <p className="mt-5 max-w-[30ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70 sm:text-2xl">{body}</p>
        </div>
        {level > 1 && <Button href="/contact" className="mt-7">Book a free call</Button>}
      </div>
    </div>
  );
}
