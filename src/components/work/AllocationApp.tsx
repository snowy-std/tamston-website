"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, TriangleAlert, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { applyFix, BOOKINGS, capacityOf, conflicts, fixesFor, loadOf, PEOPLE, PROJECTS, totals, WEEKS, type Booking, type Role } from "./allocation";
import { useDemo } from "./useDemo";

const ROLES: Role[] = ["Design", "Engineering", "Delivery"];

/** Bookings that overlap sit on separate lines inside a person's row. */
function lanes(list: Booking[]) {
  const ends: number[] = [];
  return [...list].sort((a, b) => a.start - b.start || b.load - a.load).map((b) => {
    let lane = ends.findIndex((e) => e <= b.start);
    if (lane < 0) lane = ends.length;
    ends[lane] = b.start + b.weeks;
    return { b, lane };
  });
}

export function AllocationApp() {
  const still = useReducedMotion();
  const [past, setPast] = useState<Booking[][]>([]);
  const [bookings, setBookings] = useState(BOOKINGS);
  const [view, setView] = useState<"people" | "capacity">("people");
  const [open, setOpen] = useState<{ person: string; week: number } | null>({ person: "ines", week: 3 });
  const [said, setSaid] = useState("");
  const over = useMemo(() => conflicts(bookings), [bookings]);
  const all = totals(bookings);
  const picked = open && over.some((c) => c.person === open.person && c.week === open.week) ? open : over[0];
  const person = picked && PEOPLE.find((p) => p.id === picked.person)!;
  const fixes = picked ? fixesFor(bookings, picked.person, picked.week) : [];

  const apply = (f: (typeof fixes)[number]) => { setPast([...past, bookings]); setBookings(applyFix(bookings, f)); setSaid(`Done: ${f.label}`); };
  const ref = useRef<HTMLDivElement>(null);
  const { auto, hands } = useDemo(ref, () => { if (fixes[0]) apply(fixes[0]); else { setBookings(BOOKINGS); setPast([]); setSaid(""); } }, 2300);

  return (
    <div ref={ref} {...hands} className="overflow-hidden rounded-lg bg-[#fbfaf7] text-[15px] text-[#1b1f1c] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] ring-1 ring-black/10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-black/10 px-4 py-3 sm:px-6">
        <p className="text-lg font-medium tracking-[-0.02em]">Plan, 4 Jan to 28 Feb</p>
        <div className="flex items-center gap-1" role="group" aria-label="View">
          {(["people", "capacity"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={cn("min-h-11 rounded-md px-3.5 text-[#1b1f1c]/65 hover:text-[#1b1f1c]", view === v && "bg-[#17362c] text-white hover:text-white")}>{v === "people" ? "People" : "Capacity"}</button>
          ))}
          <button type="button" disabled={!past.length} onClick={() => { setBookings(past[past.length - 1]); setPast(past.slice(0, -1)); setSaid("Last change undone"); }} className="ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 hover:bg-black/5 disabled:opacity-35"><Undo2 className="size-4" aria-hidden="true" />Undo</button>
        </div>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-black/10 border-b border-black/10">
        {[["Booked", `${all.used}%`], ["Free days", String(all.freeDays)], ["Overbooked weeks", String(over.length)]].map(([k, v], i) => (
          <div key={k} className="px-4 py-3 sm:px-6"><dt className="text-sm text-[#1b1f1c]/65">{k}</dt><dd className={cn("text-2xl font-medium tracking-[-0.03em] tabular-nums sm:text-3xl", i === 2 && over.length > 0 && "text-[#b23c10]")}>{v}</dd></div>
        ))}
      </dl>
      <div className="grid lg:grid-cols-[1fr_290px]">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Planning board, scrolls sideways on small screens">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[150px_repeat(8,1fr)] border-b border-black/10 text-sm text-[#1b1f1c]/65">
              <span className="sticky left-0 z-20 bg-[#fbfaf7]" />
              {WEEKS.map((w) => <span key={w} className="border-l border-black/[0.07] px-2 py-2">{w}</span>)}
            </div>
            {view === "people" ? PEOPLE.map((p) => {
              const rows = lanes(bookings.filter((b) => b.person === p.id)), n = Math.max(1, ...rows.map((r) => r.lane + 1));
              return (
                <div key={p.id} className="relative grid grid-cols-[150px_1fr] border-b border-black/[0.07]" style={{ height: n * 30 + 14 + (WEEKS.some((_, i) => loadOf(bookings, p.id, i) > capacityOf(p, i)) ? 18 : 0) }}>
                  <p className="sticky left-0 z-20 flex flex-col justify-center bg-[#fbfaf7] pl-4 leading-tight sm:pl-6"><span className="font-medium">{p.name}</span><span className="text-xs text-[#1b1f1c]/65">{p.role}</span></p>
                  <div className="relative">
                    {WEEKS.map((w, i) => {
                      const load = loadOf(bookings, p.id, i), cap = capacityOf(p, i), cell = { left: `${i * 12.5}%`, width: "12.5%" };
                      if (load > cap) return <button key={w} type="button" onClick={() => setOpen({ person: p.id, week: i })} aria-label={`${p.name}, week of ${w}: ${load}% booked. Show fixes`} aria-pressed={picked?.person === p.id && picked.week === i} style={cell} className="absolute inset-y-0 bg-[#e2572b]/15 ring-1 ring-[#e2572b]/50 ring-inset hover:bg-[#e2572b]/25 aria-pressed:ring-2 aria-pressed:ring-[#b23c10]"><span className="absolute right-1 bottom-1 rounded-sm bg-[#b23c10] px-1 text-xs font-medium text-white tabular-nums">{load}%</span></button>;
                      return <span key={w} style={cell} className="absolute inset-y-0 border-l border-black/[0.07]">{cap === 0 && <span className="absolute inset-1.5 grid place-items-center rounded bg-[repeating-linear-gradient(135deg,rgba(0,0,0,0.07)_0_4px,transparent_4px_9px)] text-xs text-[#1b1f1c]/70">Leave</span>}</span>;
                    })}
                    {rows.map(({ b, lane }) => {
                      const pr = PROJECTS[b.project];
                      return <motion.div key={b.id} layout={!still} layoutId={still ? undefined : `booking-${b.id}`} transition={{ type: "spring", stiffness: 320, damping: 34 }} className="pointer-events-none absolute flex h-[26px] items-center overflow-hidden rounded px-2 text-xs font-medium whitespace-nowrap" style={{ left: `calc(${b.start * 12.5}% + 3px)`, width: `calc(${b.weeks * 12.5}% - 6px)`, top: 8 + lane * 30, backgroundColor: pr.colour, color: pr.ink }}>{pr.name}, {b.load}%</motion.div>;
                    })}
                  </div>
                </div>
              );
            }) : ROLES.map((r) => {
              const team = PEOPLE.filter((p) => p.role === r);
              return (
                <div key={r} className="grid grid-cols-[150px_repeat(8,1fr)] border-b border-black/[0.07]">
                  <p className="sticky left-0 z-20 flex flex-col justify-center bg-[#fbfaf7] pl-4 sm:pl-6"><span className="font-medium">{r}</span><span className="text-xs text-[#1b1f1c]/65">{team.length} people, {totals(bookings, r).used}% booked</span></p>
                  {WEEKS.map((w, i) => {
                    const load = team.reduce((a, p) => a + loadOf(bookings, p.id, i), 0), cap = team.reduce((a, p) => a + capacityOf(p, i), 0), pct = Math.round((load / cap) * 100);
                    return <div key={w} className="relative h-28 border-l border-black/[0.07]"><div className={cn("absolute inset-x-1.5 bottom-0 origin-bottom transition-[height] duration-500", pct > 100 ? "bg-[#e2572b]" : "bg-[#1f5c45]")} style={{ height: `${Math.min(100, pct) * 0.72}%` }} /><span className="absolute top-2 left-2 text-sm tabular-nums">{pct}%</span></div>;
                  })}
                </div>
              );
            })}
          </div>
        </div>
        <aside className="border-t border-black/10 bg-[#f3f0e9] p-5 lg:border-t-0 lg:border-l" aria-label="Suggested fixes">
          {picked && person ? (
            <>
              <p className="flex items-center gap-2 font-medium text-[#b23c10]"><TriangleAlert className="size-4" aria-hidden="true" />{loadOf(bookings, person.id, picked.week)}% booked</p>
              <p className="mt-2 text-xl leading-snug font-medium tracking-[-0.02em]">{person.name}, week of {WEEKS[picked.week]}</p>
              <div className="mt-5 space-y-2">
                {fixes.map((f) => (
                  <button key={f.label} type="button" onClick={() => apply(f)} className="group w-full rounded-md bg-white p-3.5 text-left ring-1 ring-black/10 transition-shadow hover:ring-2 hover:ring-[#1f5c45]">
                    <span className="flex items-start justify-between gap-2 font-medium">{f.label}<ArrowRight className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                    <span className="mt-1 block text-sm text-[#1b1f1c]/65">{f.detail}</span>
                  </button>
                ))}
                {!fixes.length && <p className="text-[#1b1f1c]/70">Nobody in {person.role.toLowerCase()} has room for this, now or later. The plan needs another person or a new date.</p>}
              </div>
            </>
          ) : (
            <><p className="text-xl leading-snug font-medium tracking-[-0.02em]">Every week adds up.</p><p className="mt-2 text-[#1b1f1c]/70">Nobody is booked past what they can work. Undo a change to try another way.</p></>
          )}
          <p role="status" aria-live={auto ? "off" : "polite"} className="mt-5 text-sm text-[#1f5c45]">{said}</p>
        </aside>
      </div>
    </div>
  );
}
