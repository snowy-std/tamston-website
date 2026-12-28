"use client";

import { useRef, type ReactNode } from "react";
import { usePlay } from "@/lib/usePlay";

const INK = "#121316", BLUE = "#2f4fe6", GOLD = "#ffd35c", MINT = "#6fe0b4", GREY = "#e6e7ec", DIM = "#6a6d78";

/* The roads are the four lines of the Tamston mark, in the mark's own units. The left pair is built downwards, the right pair back up. */
const K = 30, at = (x: number, y: number): [number, number] => [(x - 60) * K, (y - 63) * K];
// Rounded, so the server and the browser write the same numbers.
const r2 = (n: number) => Math.round(n * 100) / 100;
const ROADS = [{ x: 10, y: 26, turn: 39, r: 16, end: 100 }, { x: 20, y: 36, turn: 39, r: 6, end: 90 }].flatMap((l) => [{ ...l, right: false }, { ...l, right: true }]).map((l) => {
  const arm = l.turn - l.x, arc = (l.r * Math.PI) / 2, stem = l.end - l.y - l.r, long = arm + arc + stem;
  const m = (x: number) => (l.right ? 120 - x : x), sweep = l.right ? 0 : 1;
  const d = l.right
    ? `M${m(l.turn + l.r)} ${l.end}V${l.y + l.r}A${l.r} ${l.r} 0 0 1 ${m(l.turn)} ${l.y}H${m(l.x)}`
    : `M${l.x} ${l.y}H${l.turn}A${l.r} ${l.r} 0 0 ${sweep} ${l.turn + l.r} ${l.y + l.r}V${l.end}`;
  /** Position and direction after a share f of the road, in the order it is built. */
  const on = (f: number): [number, number, number] => {
    const s = (l.right ? 1 - f : f) * long, a = Math.min(Math.max((s - arm) / l.r, 0), Math.PI / 2);
    const x = s < arm ? l.x + s : l.turn + l.r * Math.sin(a), y = l.y + l.r * (1 - Math.cos(a)) + Math.max(0, s - arm - arc);
    return [r2(m(x)), r2(y), r2(l.right ? 180 - (a * 180) / Math.PI : (a * 180) / Math.PI)];
  };
  return { d, on, right: l.right, long };
});
const CARS = ROADS.flatMap((r, i) => Array.from({ length: 5 }, (_, k) => ({ road: i, from: (k + i * 0.35) / 5, speed: 9 / r.long, c: k === 1 ? GOLD : "#fff" })));

const T = ({ x = -235, y, s = 30, w = 500, c = INK, end, d, children }: { x?: number; y: number; s?: number; w?: number; c?: string; end?: boolean; d?: string; children: ReactNode }) => <text data-e={d} x={x} y={y} fontSize={s} fontWeight={w} fill={c} letterSpacing={-s * 0.035} textAnchor={end ? "end" : undefined}>{children}</text>;
const Pill = ({ x, y, c, children }: { x: number; y: number; c: string; children: string }) => <g transform={`translate(${x} ${y})`}><g data-e="pill"><rect x="-58" y="-24" width="116" height="48" rx="24" fill={c} /><text textAnchor="middle" y="9" fontSize="25" fontWeight="600" fill={INK}>{children}</text></g></g>;

/* One order on its way through a business. Sample figures: 12 chairs at £200, 40 in stock before. */
const STOPS: { at: [number, number]; says: string; art: ReactNode }[] = [
  { at: at(22, 31), says: "An order comes in.", art: <>
    <T y={-104} s={42} w={700}>Order 1042</T><Pill x={184} y={-118} c={GOLD}>New</Pill>
    {[["Oak chair", "12"], ["Deliver to", "Leeds"]].map(([a, b], i) => <g key={a} data-e="row"><path d={`M-235 ${-66 + i * 68}H240`} stroke={GREY} strokeWidth="3" /><T y={-22 + i * 68} c={DIM}>{a}</T><T x={240} y={-22 + i * 68} end>{b}</T></g>)}
    <path d="M-235 70H240" stroke={GREY} strokeWidth="3" /><T y={128} c={DIM}>Total</T><T x={240} y={134} s={60} w={700} end d="sum">£2,400</T></> },
  { at: at(50, 60), says: "The stock counts itself.", art: <>
    <T y={-104} s={42} w={700}>Oak chair</T><T x={240} y={-98} s={60} w={700} end d="count">28</T>
    {Array.from({ length: 40 }, (_, i) => <rect key={i} data-e={i > 27 ? "gone" : "box"} x={-235 + (i % 10) * 48} y={-62 + Math.floor(i / 10) * 50} width="40" height="40" rx="8" fill={i > 27 ? GREY : BLUE} />)}</> },
  { at: at(50, 88), says: "The bill is sent, and paid.", art: <>
    <T y={-104} s={42} w={700}>Invoice</T><Pill x={184} y={-118} c={MINT}>Paid</Pill>
    {[430, 330, 380].map((w, i) => <rect key={w} data-e="line" x="-235" y={-60 + i * 40} width={w} height="18" rx="9" fill={GREY} />)}
    <path d="M-235 70H240" stroke={GREY} strokeWidth="3" /><T y={128} c={DIM}>Total</T><T x={240} y={134} s={60} w={700} end>£2,400</T></> },
  { at: at(70, 62), says: "Delivery books its own slot.", art: <>
    <T y={-104} s={42} w={700}>Delivery</T><T x={240} y={-104} c={DIM} end>Leeds</T>
    {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => <g key={d}><T x={-235 + i * 97} y={-40} s={25} c={DIM}>{d}</T>{[0, 1].map((r) => <rect key={r} x={-235 + i * 97} y={-20 + r * 78} width="87" height="68" rx="10" fill={GREY} />)}</g>)}
    {[[0, 0], [1, 1], [2, 0], [4, 1]].map(([c, r]) => <rect key={c} x={-235 + c * 97} y={-20 + r * 78} width="87" height="68" rx="10" fill={BLUE} fillOpacity=".25" />)}
    <g data-e="slot"><rect x={56} y={-20} width="87" height="68" rx="10" fill={BLUE} /><path d="M86 14l10 11 19-22" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></g></> },
  { at: at(98, 31), says: "You see it all, live.", art: <>
    <T y={-104} s={42} w={700}>Sales today</T><T x={240} y={-98} s={60} w={700} end d="sales">£20,650</T>
    <path data-e="area" d="M-235 134V74L-150 40L-60 62L30 6L120 20L240 -58V134Z" fill={BLUE} fillOpacity=".14" /><path data-e="chart" d="M-235 74L-150 40L-60 62L30 6L120 20L240 -58" pathLength={1} strokeDasharray="1 1" fill="none" stroke={BLUE} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><g transform="translate(240 -58)"><circle data-e="dot" r="16" fill={GOLD} stroke={INK} strokeWidth="6" /></g></> },
];
const LAST = "One system runs it all.";
const place = (x: number, y: number, z: number, sx = 800, sy = 420) => `translate(${sx} ${sy}) scale(${z}) translate(${-x} ${-y})`;

/** The home page film: the camera follows one order along roads that are being built, then steps back: the roads are the Tamston mark. */
export function RoadFilm() {
  const ref = useRef<HTMLDivElement>(null);
  usePlay(ref, (t, q, big) => {
    const world = q("[data-world]")[0], roads = q("[data-road]"), cars = q("[data-car]"), cards = q("[data-stop]"), says = q("[data-say]");
    const far = { x: 0, y: 0, z: big ? 0.31 : 0.25, sx: 800, sy: big ? 420 : 380 }, near = { z: big ? 1.2 : 1.3, sx: big ? 1000 : 800, sy: big ? 400 : 350 };
    const s = { ...far, left: 0, right: 0, go: 0 };
    const draw = () => {
      world.setAttribute("transform", place(s.x, s.y, s.z, s.sx, s.sy));
      roads.forEach((r, i) => { const v = ROADS[i].right ? s.right : s.left; r.style.strokeDashoffset = String(1 - v); r.style.opacity = v > 0.002 ? "1" : "0"; });
      CARS.forEach((c, i) => {
        const v = ROADS[c.road].right ? s.right : s.left, f = (c.from + s.go * c.speed) % 1, [x, y, a] = ROADS[c.road].on(f);
        cars[i].setAttribute("transform", `translate(${x} ${y}) rotate(${a})`); cars[i].style.opacity = String(Math.max(0, Math.min(1, (v - f) * 25, f * 25, (1 - f) * 25)));
      });
    };
    const say = (i: number, when: number) => { t.to(says, { opacity: 0, y: -16, duration: 0.25 }, when).fromTo(says[i], { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.45, immediateRender: false }, when + 0.26); };
    const money = (el: Element, from: number, to: number, when: number, pre = "£") => { const n = { v: from }; t.fromTo(n, { v: from }, { v: to, duration: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = pre + Math.round(n.v).toLocaleString("en-GB"); } }, when); };

    t.set(s, { ...far, left: 0, right: 0, go: 0 }, 0).set(cards, { scale: 0, transformOrigin: "50% 50%" }, 0).set(says, { opacity: 0 }, 0).fromTo(world, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0);
    const built: [number, number][] = [[0.22, 0], [0.78, 0], [1, 0], [1, 0.5], [1, 1]];
    let now = 0.5;
    STOPS.forEach((stop, i) => {
      const e = (n: string) => [...cards[i].querySelectorAll<SVGElement>(`[data-e=${n}]`)];
      t.to(s, { x: stop.at[0], y: stop.at[1], ...near, duration: 1.5, ease: "power3.inOut" }, now).to(s, { left: built[i][0], right: built[i][1], duration: 1.5, ease: "power2.inOut" }, now - 0.05);
      say(i, now + 0.6);
      const c = now + 1.05;
      t.to(cards[i], { scale: 1, duration: 0.6, ease: "back.out(1.5)" }, c);
      if (i === 0) { t.from(e("row"), { opacity: 0, x: -30, stagger: 0.2, duration: 0.4 }, c + 0.4); money(e("sum")[0], 0, 2400, c + 0.8); }
      if (i === 1) { t.from(e("gone"), { attr: { fill: BLUE }, stagger: 0.07, duration: 0.15 }, c + 0.6); money(e("count")[0], 40, 28, c + 0.6, ""); }
      if (i === 2) t.from(e("line"), { attr: { width: 0 }, stagger: 0.18, duration: 0.45, ease: "power2.inOut" }, c + 0.4);
      if (i === 3) t.from(e("slot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(3)" }, c + 0.8);
      if (i === 4) { t.fromTo(e("chart"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, c + 0.3).from(e("area"), { opacity: 0, duration: 0.5 }, c + 1.2).from(e("dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(3)" }, c + 1.4); money(e("sales")[0], 18250, 20650, c + 0.5); }
      if (i === 0 || i === 2) t.from(e("pill"), { scale: 0, transformOrigin: "50% 50%", duration: 0.45, ease: "back.out(2.5)" }, c + (i ? 1.3 : 0.5));
      t.to(s, { z: near.z * 1.05, duration: 1.7, ease: "none" }, now + 1.5);
      now += 3.2;
    });
    t.to(s, { ...far, duration: 1.8, ease: "power3.inOut" }, now).to(cards, { scale: 0, stagger: 0.07, duration: 0.5, ease: "back.in(1.6)" }, now + 0.35);
    say(STOPS.length, now + 1.2);
    const end = now + 5;
    t.to([world, says[STOPS.length]], { opacity: 0, duration: 0.4 }, end - 0.4);
    t.fromTo(s, { go: 0 }, { go: end, duration: end, ease: "none", onUpdate: draw }, 0);
    draw();
  });

  return (
    <div ref={ref} className="relative overflow-clip rounded-lg text-white" style={{ backgroundColor: BLUE }}>
      <svg viewBox="0 0 1600 840" preserveAspectRatio="xMidYMid slice" role="img" aria-label="One order travels along a road that is being built: the order comes in, stock goes down, the invoice is paid, delivery is booked and sales go up. Seen from above, the roads are the Tamston mark." className="block aspect-square w-full sm:aspect-[16/8.4]">
        <g data-world transform={place(0, 0, 0.25)}>
          <g transform={`scale(${K}) translate(-60 -63)`} fill="none" strokeWidth="6.4" strokeLinecap="round">
            {ROADS.map((r) => <path key={r.d} d={r.d} stroke="#fff" strokeOpacity=".13" />)}
            {ROADS.map((r) => <path key={r.d} data-road d={r.d} pathLength={1} strokeDasharray="1 1.2" stroke={INK} />)}
            {CARS.map((c, i) => { const [x, y, a] = ROADS[c.road].on(c.from); return <g key={i} data-car transform={`translate(${x} ${y}) rotate(${a})`}><rect x="-1.7" y="-.75" width="3.4" height="1.5" rx=".75" fill={c.c} /></g>; })}
          </g>
          {STOPS.map((s) => <g key={s.says} transform={`translate(${s.at[0]} ${s.at[1]})`}><g data-stop transform="scale(0)"><rect x="-276" y="-176" width="552" height="352" rx="30" fill={INK} fillOpacity=".16" transform="translate(0 14)" /><rect x="-276" y="-176" width="552" height="352" rx="30" fill="#fff" />{s.art}</g></g>)}
        </g>
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 grid text-[clamp(1.35rem,3.4vw,4rem)] leading-none font-bold tracking-[-0.05em] sm:bottom-8 sm:left-8">
        {[...STOPS.map((s) => s.says), LAST].map((x) => <p key={x} data-say className={`col-start-1 row-start-1 w-fit rounded-lg bg-white text-ink px-[.5em] pt-[.36em] pb-[.44em] ${x === LAST ? "" : "opacity-0"}`}>{x}</p>)}
      </div>
    </div>
  );
}
