"use client";

import { useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, FileSpreadsheet, Search } from "lucide-react";
import type { Feature } from "@/content/features";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Of<K> = Extract<Feature, { kind: K }>;
type Q = (s: string) => HTMLElement[];
type Reel<K> = { art: (f: Of<K>) => ReactNode; build: (tl: gsap.core.Timeline, q: Q, f: Of<K>) => void };

/* Sizes are in em, and 1em follows the card's width, so each picture scales as one piece. The markup is the finished moment. */
const card = "rounded-[.55em] bg-white shadow-[0_.1em_.5em_rgba(18,19,22,.08)]";
const Tick = ({ a, className }: { a?: string; className?: string }) => <span data-a={a} className={cn("grid size-[1.5em] shrink-0 place-items-center rounded-full bg-(--c) text-white", className)}><Check className="size-[.95em]" strokeWidth={3.5} /></span>;
const Note = ({ children, bad }: { children: ReactNode; bad?: boolean }) => <span data-a="note" className={cn("rounded-full px-[.8em] py-[.3em] text-white", bad ? "bg-[#d9342b]" : "bg-[#137a4b]")}>{children}</span>;
const Pointer = ({ style }: { style: CSSProperties }) => <svg data-a="hand" viewBox="0 0 24 24" className="absolute size-[2em] drop-shadow-[0_.1em_.2em_rgba(0,0,0,.35)]" style={style}><path d="M4 2l15 11-7 1-3.500 7z" fill="#121316" stroke="#fff" strokeWidth="1.600" /></svg>;
const POP = { scale: 0, duration: 0.45, ease: "back.out(2.2)" };

const REELS: { [K in Feature["kind"]]: Reel<K> } = {
  read: {
    art: (f) => (
      <div className="space-y-[.7em]">
        <p data-a="msg" className={cn(card, "p-[.9em] leading-[1.7]")}>{f.text.map((t, i) => typeof t === "string" ? t : <span key={i} data-a="hl" className="rounded-[.2em] bg-no-repeat px-[.15em]" style={{ backgroundImage: "linear-gradient(#ffd98a,#ffd98a)", backgroundSize: "100% 100%" }}>{t[0]}</span>)}</p>
        <dl className="grid grid-cols-2 gap-[.5em]">{f.fields.map(([l, v]) => <div key={l} className={cn(card, "px-[.8em] py-[.45em]")}><dt className="text-[.72em] text-ink/60">{l}</dt><dd data-a="val" className="h-[1.4em]">{v}</dd></div>)}</dl>
      </div>
    ),
    build: (tl, q, f) => {
      tl.from(q("[data-a=msg]"), { y: 30, opacity: 0, duration: 0.5 }).from(q("dl > div"), { opacity: 0, y: 14, stagger: 0.06, duration: 0.3 }, 0.3);
      f.fields.forEach((_, i) => tl.from(q("[data-a=hl]")[i], { backgroundSize: "0% 100%", duration: 0.35, ease: "power2.inOut" }, 0.9 + i * 0.5).from(q("[data-a=val]")[i], { y: -26, opacity: 0, duration: 0.35 }, 1.15 + i * 0.5));
    },
  },
  rows: {
    art: (f) => (
      <div className="relative space-y-[.5em]">
        {f.rows.map(([l, r], i) => <p key={l} data-a="row" data-hit={i === f.mark || undefined} className={cn(card, "flex justify-between px-[.9em] py-[.75em]")} style={i === f.mark ? { backgroundColor: f.good ? "#c9f2dc" : "#ffd3ca" } : undefined}><span>{l}</span><span className="tabular-nums">{r}</span></p>)}
        <span data-a="scan" className="absolute inset-x-[-.4em] top-0 h-[.2em] rounded-full bg-(--c) opacity-0" />
        <p className="flex justify-end pt-[.2em]"><Note bad={!f.good}>{f.note}</Note></p>
      </div>
    ),
    build: (tl, q, f) => {
      const hit = q("[data-hit]");
      tl.from(q("[data-a=row]"), { x: -40, opacity: 0, stagger: 0.12, duration: 0.45 }).set(q("[data-a=scan]"), { opacity: 1 }, 0.9)
        .fromTo(q("[data-a=scan]"), { top: "0%" }, { top: "76%", duration: 1.1, ease: "power1.inOut" }, 0.9).set(q("[data-a=scan]"), { opacity: 0 })
        .from(hit, { backgroundColor: "#fff", duration: 0.2 }, 1.2 + f.mark * 0.3);
      if (f.good) tl.fromTo(hit, { scale: 1 }, { scale: 1.05, duration: 0.3, ease: "back.out(3)" }, 2.1);
      else tl.to(hit, { keyframes: { x: [0, -7, 7, -4, 4, 0] }, duration: 0.45 }, 2.1);
      tl.from(q("[data-a=note]"), POP, 2.25);
    },
  },
  track: {
    art: (f) => (
      <div className={cn(card, "px-[1.2em] py-[2em]")}>
        <p data-a="now" className="mb-[1em] text-[1.9em] leading-none tracking-[-0.04em]">{f.stops.at(-1)}</p>
        <div className="relative mx-[.75em] h-[1.5em]">
          <span className="absolute inset-x-0 top-1/2 h-[.25em] -translate-y-1/2 rounded-full bg-ink/12" /><span data-a="line" className="absolute inset-x-0 top-1/2 h-[.25em] origin-left -translate-y-1/2 rounded-full bg-(--c)" />
          {f.stops.map((s, i) => <span key={s} className="absolute top-0 -translate-x-1/2" style={{ left: `${(i / (f.stops.length - 1)) * 100}%` }}><span className="absolute inset-[.35em] rounded-full bg-[#c9c9c4]" /><Tick a="tick" className="relative" /></span>)}
        </div>
        <p className="mt-[.6em] flex justify-between text-[.8em]">{f.stops.map((s) => <span key={s}>{s}</span>)}</p>
      </div>
    ),
    build: (tl, q, f) => {
      const now = q("[data-a=now]")[0], n = f.stops.length - 1;
      tl.set(q("[data-a=line]"), { scaleX: 0 }, 0);
      f.stops.forEach((s, i) => {
        const at = 0.2 + i * 0.95;
        if (i) tl.to(q("[data-a=line]"), { scaleX: i / n, duration: 0.6, ease: "power2.inOut" }, at - 0.55);
        tl.from(q("[data-a=tick]")[i], POP, at).call(() => { now.textContent = s; }, [], at).fromTo(now, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, immediateRender: false }, at);
      });
    },
  },
  board: {
    art: (f) => (
      <div className="relative h-[13em]">
        <div className="grid h-full grid-cols-3 gap-[.5em]">{f.cols.map((c) => <div key={c} className="rounded-[.55em] bg-ink/6 p-[.55em]">{c}</div>)}</div>
        {f.others.map(([c, r, t]) => <p key={t} className={cn(card, "absolute w-[29%] px-[.6em] py-[.7em]")} style={{ left: `${1.800 + c * 34}%`, top: `${2.500 + r * 3.400}em` }}>{t}</p>)}
        <p data-a="card" className="absolute top-[2.500em] left-[69.800%] w-[29%] rounded-[.55em] bg-(--c) px-[.6em] py-[.7em] text-white shadow-[0_.6em_1.200em_rgba(18,19,22,.25)]">{f.card}</p>
        <Pointer style={{ left: "88%", top: "4.200em" }} />
        <p className="absolute right-[.4em] bottom-[.5em]"><Note>{f.note}</Note></p>
      </div>
    ),
    build: (tl, q) => {
      const c = q("[data-a=card]"), h = q("[data-a=hand]");
      tl.from(c, { ...POP }, 0).set(c, { left: "1.8%" }, 0).fromTo(h, { left: "60%", top: "11em", opacity: 0 }, { left: "20%", top: "4.2em", opacity: 1, duration: 0.7, ease: "power2.inOut" }, 0.4)
        .to(h, { scale: 0.82, duration: 0.12 }, 1.15).to(c, { rotation: 4, scale: 1.06, duration: 0.2 }, 1.2)
        .to(c, { left: "69.8%", duration: 1.1, ease: "power2.inOut" }, 1.4).to(h, { left: "88%", duration: 1.1, ease: "power2.inOut" }, 1.4)
        .to(c, { rotation: 0, scale: 1, duration: 0.35, ease: "back.out(3)" }, 2.5).to(h, { scale: 1, duration: 0.15 }, 2.5).from(q("[data-a=note]"), POP, 2.7);
    },
  },
  bars: {
    art: (f) => (
      <div className={cn(card, "relative space-y-[1em] px-[1.1em] py-[1.3em]")}>
        {f.bars.map(([l, v, t]) => { const over = f.limit !== undefined && v > f.limit; return (
          <div key={l}><p className="mb-[.35em] flex justify-between"><span>{l}</span><span data-a="v">{t}</span></p><div className="h-[1.1em] rounded-full bg-ink/8"><div data-a="bar" className="h-full origin-left rounded-full" style={{ width: `${v * 100}%`, backgroundColor: over ? "#d9342b" : "var(--c)" }} /></div></div>
        ); })}
        {f.limit !== undefined && <span className="absolute inset-y-[1em] border-l-[.15em] border-dashed border-ink/45" style={{ left: `calc(1.100em + (100% - 2.200em) * ${f.limit})` }} />}
      </div>
    ),
    build: (tl, q) => { tl.from(q("[data-a=bar]"), { width: "0%", duration: 1.3, stagger: 0.28, ease: "power3.out" }, 0.2).from(q("[data-a=v]"), { opacity: 0, x: 16, duration: 0.35, stagger: 0.28 }, 1); },
  },
  checks: {
    art: (f) => (
      <div className="relative space-y-[.5em]">
        {f.items.map((t) => <p key={t} className={cn(card, "flex items-center gap-[.8em] px-[.9em] py-[.75em]")}><span className="relative size-[1.5em] shrink-0 rounded-full ring-[.12em] ring-ink/25 ring-inset"><Tick a="tick" className="absolute inset-0" /></span><span data-a="t">{t}</span></p>)}
        <Pointer style={{ left: "6%", top: "82%" }} />
      </div>
    ),
    build: (tl, q, f) => {
      const h = q("[data-a=hand]");
      tl.from(q("p"), { y: 24, opacity: 0, stagger: 0.1, duration: 0.4 }, 0).fromTo(h, { left: "70%", top: "95%", opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.2);
      f.items.forEach((_, i) => { const at = 0.6 + i * 0.85; tl.to(h, { left: "6%", top: `${14 + i * 34}%`, duration: 0.5, ease: "power2.inOut" }, at).to(h, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, at + 0.5).from(q("[data-a=tick]")[i], POP, at + 0.55).to(q("[data-a=t]")[i], { opacity: 0.55, duration: 0.3 }, at + 0.6); });
    },
  },
  chat: {
    art: (f) => (
      <div className="flex flex-col gap-[.6em]">
        {f.msgs.map(([s, t]) => <p key={t} data-a="b" className={cn("relative max-w-[82%] rounded-[1.1em] px-[1em] py-[.7em]", s === "in" ? "self-start rounded-bl-[.25em] bg-white shadow-[0_.1em_.5em_rgba(18,19,22,.08)]" : "self-end rounded-br-[.25em] bg-(--c) text-white")}><span data-a="t">{t}</span><span data-a="dots" className="absolute inset-0 flex items-center justify-center gap-[.3em] opacity-0">{[0, 1, 2].map((i) => <i key={i} className="size-[.45em] rounded-full bg-current" />)}</span></p>)}
      </div>
    ),
    build: (tl, q, f) => f.msgs.forEach(([s], i) => {
      const at = 0.1 + i * 1.25, d = q("[data-a=dots]")[i];
      tl.from(q("[data-a=b]")[i], { scale: 0, transformOrigin: s === "in" ? "0% 100%" : "100% 100%", duration: 0.4, ease: "back.out(1.8)" }, at).set(q("[data-a=t]")[i], { opacity: 0 }, 0).set(d, { opacity: 1 }, 0)
        .to(d.children, { y: "-.35em", duration: 0.18, stagger: 0.09, yoyo: true, repeat: 1 }, at + 0.3).to(d, { opacity: 0, duration: 0.12 }, at + 0.85).to(q("[data-a=t]")[i], { opacity: 1, duration: 0.2 }, at + 0.92);
    }),
  },
  doc: {
    art: (f) => (
      <div className={cn(card, "relative mx-auto w-[78%] px-[1.3em] py-[1.3em]")} data-a="page">
        <p className="text-[1.35em] leading-none tracking-[-0.03em]">{f.head}</p>
        <div className="my-[1.1em] space-y-[.6em]">{[92, 70, 84].map((w) => <span key={w} data-a="l" className="block h-[.55em] origin-left rounded-full bg-ink/12" style={{ width: `${w}%` }} />)}</div>
        <p className="flex items-baseline justify-between border-t border-ink/12 pt-[.8em]"><span>Total</span><span data-a="sum" className="text-[1.7em] leading-none tracking-[-0.04em]">{f.total}</span></p>
        <span data-a="stamp" className="absolute top-[34%] right-[-1.200em] rotate-[-9deg] rounded-[.4em] bg-[#137a4b] px-[.8em] py-[.4em] text-[1.25em] text-white shadow-[0_.4em_1em_rgba(18,19,22,.25)]">{f.stamp}</span>
      </div>
    ),
    build: (tl, q) => {
      tl.from(q("[data-a=page]"), { y: 90, opacity: 0, rotation: 3, duration: 0.7 }).from(q("[data-a=l]"), { scaleX: 0, stagger: 0.25, duration: 0.45, ease: "power2.inOut" }, 0.6)
        .from(q("[data-a=sum]"), { y: 18, opacity: 0, duration: 0.4 }, 1.6).from(q("[data-a=stamp]"), { scale: 2.6, rotation: 14, opacity: 0, duration: 0.32, ease: "power3.in" }, 2.2).to(q("[data-a=page]"), { keyframes: { y: [0, 5, 0] }, duration: 0.25 }, 2.52);
    },
  },
  import: {
    art: (f) => (
      <div className="space-y-[.9em]">
        <p data-a="file" className="mx-auto flex w-fit items-center gap-[.5em] rounded-[.55em] bg-(--c) px-[.9em] py-[.6em] text-white"><FileSpreadsheet className="size-[1.3em]" />{f.file}</p>
        <div className="space-y-[.5em]">{f.map.map(([a, b]) => <div key={a} className="grid grid-cols-[1fr_4em_1fr] items-center"><p data-a="from" className={cn(card, "px-[.8em] py-[.6em] text-ink/65")}>{a}</p><span className="relative h-[.2em]"><span data-a="wire" className="absolute inset-0 origin-left bg-(--c)" /><span data-a="bit" className="absolute top-1/2 left-0 size-[.7em] -translate-y-1/2 rounded-full bg-(--c) opacity-0" /></span><p data-a="to" className={cn(card, "flex justify-between px-[.8em] py-[.6em]")}>{b}<Check data-a="tick" className="size-[1.2em] text-[#137a4b]" strokeWidth={3} /></p></div>)}</div>
      </div>
    ),
    build: (tl, q, f) => {
      tl.from(q("[data-a=file]"), { y: -80, rotation: -8, opacity: 0, duration: 0.6, ease: "bounce.out" }).from(q("[data-a=from]"), { y: -26, opacity: 0, stagger: 0.1, duration: 0.35 }, 0.6).from(q("[data-a=to]"), { opacity: 0, x: 20, stagger: 0.1, duration: 0.35 }, 0.7);
      f.map.forEach((_, i) => { const at = 1.3 + i * 0.45; tl.from(q("[data-a=wire]")[i], { scaleX: 0, duration: 0.4, ease: "power2.inOut" }, at).fromTo(q("[data-a=bit]")[i], { left: "0%", opacity: 1 }, { left: "90%", duration: 0.45, ease: "power1.inOut", immediateRender: false }, at + 0.1).set(q("[data-a=bit]")[i], { opacity: 0 }, at + 0.55).from(q("[data-a=tick]")[i], POP, at + 0.5); });
    },
  },
  rule: {
    art: (f) => (
      <div className="flex flex-col items-center">
        <p data-a="when" className={cn(card, "w-full px-[1em] py-[.9em]")}><span className="block text-[.72em] text-ink/60">When</span>{f.when}</p>
        <span className="relative h-[3.2em] w-[.2em]"><span data-a="wire" className="absolute inset-0 origin-top bg-(--c)" /><span data-a="bit" className="absolute left-1/2 size-[.9em] -translate-x-1/2 rounded-full bg-(--c) opacity-0" /></span>
        <p data-a="then" className="flex w-full items-center justify-between rounded-[.55em] bg-(--c) px-[1em] py-[.9em] text-white"><span><span className="block text-[.72em] text-white/75">Then</span>{f.then}</span><Tick a="tick" className="bg-white text-ink" /></p>
      </div>
    ),
    build: (tl, q) => {
      tl.from(q("[data-a=when]"), { y: -30, opacity: 0, duration: 0.5 }).from(q("[data-a=then]"), { opacity: 0.25, duration: 0.3 }, 1.7).from(q("[data-a=wire]"), { scaleY: 0, duration: 0.6, ease: "power2.inOut" }, 0.9)
        .fromTo(q("[data-a=bit]"), { top: "0%", opacity: 1 }, { top: "72%", duration: 0.6, ease: "power2.in", immediateRender: false }, 1.1).set(q("[data-a=bit]"), { opacity: 0 }, 1.7).fromTo(q("[data-a=then]"), { scale: 0.96 }, { scale: 1, duration: 0.5, ease: "back.out(4)" }, 1.7).from(q("[data-a=tick]"), POP, 2);
    },
  },
  clock: {
    art: (f) => (
      <div className={cn(card, "px-[1.2em] py-[1.8em] text-center")}>
        <span data-a="state" className="inline-block rounded-full bg-[#137a4b] px-[.9em] py-[.3em] text-white">{f.end}</span>
        <p data-a="time" className="mt-[.15em] text-[5em] leading-none tracking-[-0.06em] tabular-nums">0:45</p>
        <div className="mt-[1.4em] flex h-[.8em] gap-[.25em]"><span className="flex-[26] rounded-full bg-ink/10"><span data-a="p" className="block h-full rounded-full bg-(--c)" /></span><span className="flex-[8] rounded-full bg-ink/10"><span data-a="p" className="block h-full rounded-full bg-[#e8a51c]" /></span><span className="flex-[19] rounded-full bg-ink/10"><span data-a="p" className="block h-full rounded-full bg-(--c)" /></span></div>
      </div>
    ),
    build: (tl, q, f) => {
      const n = { v: 0 }, time = q("[data-a=time]")[0], st = q("[data-a=state]")[0], bars = q("[data-a=p]");
      const show = () => { time.textContent = `0:${String(Math.round(n.v)).padStart(2, "0")}`; }, state = (t: string, c: string, at: number) => tl.call(() => { st.textContent = t; st.style.backgroundColor = c; st.style.color = c === "#e8a51c" ? "#121316" : "#fff"; }, [], at).fromTo(st, { scale: 0.8 }, { scale: 1, duration: 0.35, ease: "back.out(3)", immediateRender: false }, at);
      tl.from(bars[0], { width: "0%", duration: 1.5, ease: "none" }, 0.2).from(bars[1], { width: "0%", duration: 0.9, ease: "none" }, 1.8).from(bars[2], { width: "0%", duration: 1.1, ease: "none" }, 2.8);
      state("Working", "#137a4b", 0); state(f.pause, "#e8a51c", 1.75); state("Working", "#137a4b", 2.75); state(f.end, "#137a4b", 3.95);
      tl.fromTo(n, { v: 0 }, { v: 26, duration: 1.5, ease: "none", onUpdate: show }, 0.2).to(n, { v: 45, duration: 1.1, ease: "none", onUpdate: show }, 2.8);
    },
  },
  search: {
    art: (f) => (
      <div className="space-y-[.6em]">
        <p className={cn(card, "flex items-center gap-[.6em] px-[.9em] py-[.75em] ring-[.12em] ring-(--c)")}><Search className="size-[1.2em]" /><span data-a="type">{f.query}</span><i data-a="caret" className="-ml-[.4em] h-[1.2em] w-[.12em] bg-ink" /></p>
        {f.results.map((r, i) => <p key={r} data-a={i === f.hit ? "hit" : "miss"} className={cn("rounded-[.55em] px-[.9em] py-[.75em]", i === f.hit ? "bg-(--c) text-white" : "bg-white opacity-35")}>{r}</p>)}
      </div>
    ),
    build: (tl, q, f) => {
      const t = q("[data-a=type]")[0], n = { v: 0 };
      tl.fromTo(n, { v: 0 }, { v: f.query.length, duration: 0.9, ease: "none", onStart: () => { t.textContent = ""; }, onUpdate: () => { t.textContent = f.query.slice(0, Math.floor(n.v + 0.01)); } }, 0.7)
        .fromTo(q("[data-a=caret]"), { opacity: 1 }, { opacity: 0, duration: 0.01, repeat: 9, repeatDelay: 0.32, yoyo: true }, 0)
        .from(q("[data-a=miss]"), { opacity: 1, duration: 0.3 }, 1.5).from(q("[data-a=hit]"), { backgroundColor: "#fff", color: "#121316", duration: 0.3 }, 1.7).fromTo(q("[data-a=hit]"), { scale: 1 }, { scale: 1.04, duration: 0.35, ease: "back.out(3)" }, 1.8);
    },
  },
};
export const reel = (f: Feature) => REELS[f.kind] as unknown as Reel<Feature["kind"]>;

/** Runs every [data-reel] inside `ref` while it is on screen. */
function useReels(ref: RefObject<HTMLElement | null>, items: Feature[]) {
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reel]", ref.current).forEach((el, i) => {
        const t = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "power3.out" } });
        reel(items[i]).build(t, gsap.utils.selector(el), items[i] as never);
        const end = t.duration();
        // The slow push-in keeps the picture moving after its story is told.
        t.fromTo(el, { scale: 0.97 }, { scale: 1.05, duration: end + 1.5, ease: "none" }, 0).to(el, { opacity: 0, duration: 0.3 }, end + 1.2);
        ScrollTrigger.create({ trigger: el, start: "top 95%", end: "bottom 5%", onToggle: (s) => { if (s.isActive) t.play(); else t.pause(); } });
      });
    });
  }, { scope: ref });
}

/** The big moving picture next to one step of a case study. */
export function StepReel({ item, color }: { item: Feature; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useReels(ref, [item]);
  return (
    <div ref={ref} className="@container relative grid h-full items-center overflow-clip rounded-lg p-4 sm:p-14 lg:min-h-[560px]" style={{ backgroundColor: color, "--c": color } as CSSProperties}>
      <div aria-hidden="true" className="mx-auto grid min-h-[20em] w-full max-w-[34em] items-center rounded-lg bg-[#f0f0ec] p-[1.6em] font-medium tracking-[-0.02em]" style={{ fontSize: "clamp(13px, 2.75cqw, 26px)" }}><div data-reel>{reel(item).art(item as never)}</div></div>
    </div>
  );
}

export function Features({ title, items, color }: { title: string; items: Feature[]; color: string }) {
  const ref = useRef<HTMLElement>(null);
  useReels(ref, items);

  return (
    <section ref={ref} className="wide py-24 sm:py-36" aria-labelledby="features" style={{ "--c": color } as CSSProperties}>
      <h2 id="features" className="text-[clamp(2.75rem,6vw,6rem)] leading-[0.95] font-bold tracking-[-0.055em]">{title}</h2>
      <ul className={cn("mt-12 grid gap-2 sm:mt-16 md:grid-cols-2", items.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3")}>
        {items.map((f) => (
          <li key={f.title} className="@container flex flex-col overflow-hidden rounded-lg bg-[#f0f0ec]">
            <div aria-hidden="true" className="grid aspect-[1/.82] items-center px-[8%] font-medium tracking-[-0.02em]" style={{ fontSize: "clamp(13px, 3.900cqw, 22px)" }}><div data-reel>{reel(f).art(f as never)}</div></div>
            <div className="p-6 pt-2 sm:p-8 sm:pt-2"><h3 className="text-2xl leading-[1.05] font-semibold tracking-[-0.04em] sm:text-3xl">{f.title}</h3><p className="mt-2 text-lg leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{f.body}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
