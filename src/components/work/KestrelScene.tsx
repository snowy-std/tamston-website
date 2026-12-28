"use client";

import { useRef, useState } from "react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { useDemo } from "./useDemo";

type Job = { id: string; title: string; mins: number; urgent?: boolean };
type Booking = Job & { eng: number; day: number; start: number };
const ENGINEERS = [["Dan Okafor", "#f97316"], ["Megan Hughes", "#22d3ee"], ["Ravi Patel", "#a3e635"], ["Chloe Bennett", "#f472b6"]];
const DAYS = ["Mon 28 Dec", "Tue 29 Dec", "Wed 30 Dec", "Thu 31 Dec"];
const WAITING: Job[] = [{ id: "J-1001", title: "Fire panel showing fault", mins: 120 }, { id: "J-1003", title: "Emergency light not charging", mins: 90, urgent: true }, { id: "J-1004", title: "Water heater service", mins: 180 }, { id: "J-1008", title: "Annual gas boiler service", mins: 120 }];
const START: Booking[] = [
  { id: "a", title: "Annual gas boiler service", mins: 270, eng: 0, day: 0, start: 480 }, { id: "b", title: "Chiller maintenance", mins: 270, eng: 0, day: 0, start: 750 },
  { id: "c", title: "Annual gas boiler service", mins: 120, eng: 1, day: 2, start: 660 }, { id: "d", title: "Fire alarm quarterly test", mins: 90, eng: 3, day: 0, start: 480 },
];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** What the demo does by itself: a job, an engineer and a day. Dan's Monday is full, so the third one is refused. */
const SHOW: [string, number, number][] = [["J-1001", 3, 0], ["J-1003", 1, 0], ["J-1004", 0, 0], ["J-1004", 2, 1], ["J-1008", 1, 2]];

/** Kestrel's own rule: the first gap long enough between 08:00 and 18:00. */
export function firstFree(day: { start: number; mins: number }[], mins: number): number | null {
  let start = 480;
  for (const b of [...day].sort((x, y) => x.start - y.start)) {
    if (start + mins <= b.start) break;
    start = Math.max(start, Math.ceil((b.start + b.mins) / 15) * 15);
  }
  return start + mins <= 1080 ? start : null;
}

export function KestrelScene({ heading }: { heading: React.ReactNode }) {
  const still = useReducedMotion();
  const [booked, setBooked] = useState(START);
  const [picked, setPicked] = useState<string | null>("J-1001");
  const [note, setNote] = useState<{ bad: boolean; text: string } | null>(null);
  const tray = WAITING.filter((j) => !booked.some((b) => b.id === j.id));
  const job = tray.find((j) => j.id === picked);

  function book(id: string | undefined, eng: number, day: number) {
    const j = tray.find((x) => x.id === id);
    if (!j) return setNote({ bad: true, text: tray.length ? "Pick a waiting job first" : "Everything is booked" });
    const start = firstFree(booked.filter((b) => b.eng === eng && b.day === day), j.mins);
    if (start === null) return setNote({ bad: true, text: `${ENGINEERS[eng][0]} has no free ${j.mins} minutes left on ${DAYS[day]}` });
    setBooked([...booked, { ...j, eng, day, start }]);
    setPicked(tray.find((x) => x.id !== j.id)?.id ?? null);
    setNote({ bad: false, text: `${j.id} booked with ${ENGINEERS[eng][0]}, ${DAYS[day]} at ${hhmm(start)}` });
  }
  const restart = () => { setBooked(START); setPicked("J-1001"); setNote(null); };
  const ref = useRef<HTMLDivElement>(null), turn = useRef(0);
  const { auto, hands } = useDemo(ref, () => {
    const [id, eng, day] = SHOW[turn.current % SHOW.length];
    if (!tray.length) { turn.current = 0; restart(); }
    else if (picked !== id || note) { setPicked(id); setNote(null); }
    else { book(id, eng, day); turn.current++; }
  }, 1300);
  const move = { layout: !still, transition: { type: "spring" as const, stiffness: 380, damping: 36 } };

  return (
    <div ref={ref} {...hands} className="rounded-xl bg-[#07080a] px-4 py-10 text-[#eeeff1] sm:px-10 sm:py-16">
      {heading}
      <LayoutGroup>
        <div className="mt-12 grid gap-4 lg:grid-cols-[250px_1fr]">
          <div className="rounded-lg bg-[#0f1114] p-4 ring-1 ring-white/10">
            <p className="font-medium">Waiting to be booked</p>
            <p className="text-sm text-[#a0a5ae]">{tray.length} {tray.length === 1 ? "job" : "jobs"}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {tray.map((j) => (
                <motion.div key={j.id} layoutId={j.id} {...move}>
                  <button type="button" draggable aria-pressed={picked === j.id} onClick={() => { setPicked(j.id); setNote(null); }} onDragStart={(e) => { e.dataTransfer.setData("text/plain", j.id); setPicked(j.id); }}
                    className={cn("w-full cursor-grab rounded-md bg-[#171a1f] p-3 text-left text-sm ring-1 ring-white/10 transition-shadow", picked === j.id && "ring-2 ring-[#9db0ff]")}>
                    <span className="flex justify-between text-xs text-[#a0a5ae]"><span>{j.id}, {j.mins} min</span>{j.urgent && <span className="text-[#ff8a7a]">Urgent</span>}</span>
                    <span className="mt-1 block font-medium">{j.title}</span>
                  </button>
                </motion.div>
              ))}
              {!tray.length && <p className="text-sm text-[#a0a5ae]">Everything is booked.</p>}
            </div>
            <button type="button" onClick={restart} className="mt-4 min-h-11 text-sm text-[#a0a5ae] underline-offset-4 hover:text-[#eeeff1] hover:underline">Start again</button>
          </div>
          <div className="overflow-x-auto rounded-lg bg-[#0f1114] ring-1 ring-white/10" tabIndex={0} role="region" aria-label="Schedule, scrolls sideways on small screens">
            <div className="grid min-w-[720px] grid-cols-[132px_repeat(4,1fr)]">
              <span className="border-b border-white/10" />
              {DAYS.map((d) => <p key={d} className="border-b border-l border-white/10 px-3 py-2.5 text-sm font-medium">{d}</p>)}
              {ENGINEERS.map(([name, colour], e) => (
                <div key={name} className="contents">
                  <p className="flex items-center gap-2 border-b border-white/10 px-3 text-sm"><span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: colour }} />{name}</p>
                  {DAYS.map((d, i) => (
                    <div key={d} className="relative min-h-28 border-b border-l border-white/10 p-1.5" onDragOver={(ev) => ev.preventDefault()} onDrop={(ev) => { ev.preventDefault(); book(ev.dataTransfer.getData("text/plain"), e, i); }}>
                      <button type="button" onClick={() => book(job?.id, e, i)} aria-label={`Book ${job ? job.title : "a job"} with ${name} on ${d}`} className="absolute inset-0 transition-colors hover:bg-[#3b5bff]/20 focus-visible:bg-[#3b5bff]/20" />
                      <div className="pointer-events-none relative space-y-1.5">
                        {booked.filter((b) => b.eng === e && b.day === i).sort((x, y) => x.start - y.start).map((b) => (
                          <motion.div key={b.id} layoutId={b.id} {...move} className="rounded-md border-l-[3px] bg-[#171a1f] px-2 py-1.5 text-xs" style={{ borderLeftColor: colour }}>
                            <span className="text-[#a0a5ae] tabular-nums">{hhmm(b.start)} to {hhmm(b.start + b.mins)}</span>
                            <span className="block font-medium">{b.title}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </LayoutGroup>
      <p role="status" aria-live={auto ? "off" : "polite"} className={cn("mt-4 min-h-7 text-lg", note?.bad ? "text-warn" : "text-ok")}>{note?.text}</p>
    </div>
  );
}
