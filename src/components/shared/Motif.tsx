"use client";

import { useRef, type ReactNode } from "react";
import { usePlay, type Q } from "@/lib/usePlay";

/* Big plain shapes that act out one idea each. Drawn on 800 x 640: currentColor, plus --a and --b from the parent. */
const A = "var(--a)", B = "var(--b)", ME = "currentColor", BG = "var(--bg)";
const At = ({ x, y, r = 0, children }: { x: number; y: number; r?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{children}</g>;
const Tick = ({ s = 1, c = BG }: { s?: number; c?: string }) => <path d="M-14 1l10 11L16-11" transform={`scale(${s})`} fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />;
const Hand = () => <path d="M0 0L44 32L23 35L13 55Z" fill={ME} stroke={BG} strokeWidth="5" strokeLinejoin="round" />;
const Person = ({ c }: { c: string }) => <><circle cy="-26" r="25" fill={c} /><path d="M-46 50a46 44 0 0 1 92 0Z" fill={c} /></>;
const mid = { transformOrigin: "50% 50%" }, POP = { scale: 0, ...mid, duration: 0.5, ease: "back.out(2)" };
/** The same "random" number every time, so the server and the browser draw the same picture. */
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };

type Motif = { art: ReactNode; build: (t: gsap.core.Timeline, q: Q) => void };

const FIT = [[0, 0, 2, 2, ME], [2, 0, 2, 1, A], [2, 1, 1, 2, B], [3, 1, 1, 3, ME], [0, 2, 1, 2, A], [1, 2, 1, 1, B], [1, 3, 2, 1, ME]] as const;
const RING = Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.39; return [Math.round(400 + 318 * Math.cos(a)), Math.round(320 + 236 * Math.sin(a))]; });
const LINKS = [[170, 150], [630, 150], [630, 490], [170, 490]];
const BARS = [3, 5, 4, 7, 6, 9].flatMap((n, c) => Array.from({ length: n }, (_, r) => [150 + c * 100, 540 - r * 54, c]));
const SCRIBBLE = "M70 330C150 120 260 160 230 330S90 500 190 520S420 330 330 200S470 60 500 220S360 480 470 510S690 380 610 250S660 120 730 300";
const PAPERS = Array.from({ length: 9 }, (_, i) => [548 + (i % 3) * 92, 212 + Math.floor(i / 3) * 112]);
const WALL = [[0, 0, 3], [3, 0, 2], [5, 0, 1], [0, 1, 1], [1, 1, 2], [3, 1, 3], [0, 2, 2], [2, 2, 3], [5, 2, 1], [0, 3, 3], [3, 3, 1], [4, 3, 2]];
const NOTES = [[150, 170, -14, 190], [400, 120, 9, 150], [640, 200, -8, 200], [230, 350, 12, 160], [500, 340, -17, 210], [140, 520, 8, 170], [390, 530, -6, 150], [650, 500, 15, 180]];

/** Fifteen cells: where each one sits in the finished app. In the spreadsheet they lie all over the grid. */
const CELLS = Array.from({ length: 15 }, (_, i) => { const r = Math.floor(i / 3), c = i % 3, slot = (i * 7) % 30; return { x: [292, 420, 580][c], y: 183 + r * 74, w: [104, 134, 76][c], from: { x: 110 + (slot % 5) * 120, y: 156 + Math.floor(slot / 5) * 73, width: 100 }, fill: c === 2 ? A : ME }; });

const MOTIFS = {
  /* The main offer: the cells of a crowded sheet move into an app, and the team joins. */
  sheet: {
    art: <><rect x="100" y="70" width="600" height="500" rx="26" fill={B} /><path d="M100 132H700" stroke={ME} strokeWidth="6" />{[0, 1, 2].map((i) => <circle key={i} cx={134 + i * 28} cy="101" r="8" fill={ME} />)}
      <g data-g opacity="0" stroke={ME} strokeOpacity=".25" strokeWidth="3">{[1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 120} 135V570`} />)}{[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M100 ${132 + i * 73}H700`} />)}</g>
      <g data-side>{[0, 1, 2, 3].map((i) => <rect key={i} x="124" y={164 + i * 56} width={[112, 90, 104, 80][i]} height="32" rx="16" fill={i ? ME : A} fillOpacity={i ? 0.16 : 1} />)}</g>
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} data-row x="268" y={162 + i * 74} width="408" height="62" rx="14" fill={ME} fillOpacity=".08" />)}
      {CELLS.map((c, i) => <rect key={i} data-c x={c.x} y={c.y} width={c.w} height="20" rx="10" fill={c.fill} />)}
      {[0, 1, 2, 3].map((i) => <At key={i} x={250 + i * 100} y={570}><g data-u><circle r="46" fill={BG} /><circle r="38" fill={i % 2 ? ME : A} /><circle cy="-8" r="11" fill={B} /><path d="M-20 22a20 18 0 0 1 40 0Z" fill={B} /></g></At>)}</>,
    build: (t, q) => {
      const c = q("[data-c]"), u = q("[data-u]");
      t.set(q("[data-g]"), { opacity: 1 }, 0).set(q("[data-side]"), { opacity: 0, x: -40 }, 0).set(q("[data-row]"), { attr: { width: 0 } }, 0).set(u.slice(1), { scale: 0, ...mid }, 0);
      c.forEach((e, i) => { const f = CELLS[i]; t.fromTo(e, { attr: { ...f.from, width: 0 } }, { attr: { width: 100 }, duration: 0.25 }, 0.2 + i * 0.07).to(e, { attr: { x: f.x, y: f.y, width: f.w }, duration: 0.9, ease: "power3.inOut" }, 2.2 + i * 0.05); });
      [2, 7, 11].forEach((i, k) => t.to(c[i], { keyframes: { x: [0, -8, 8, -5, 5, 0] }, duration: 0.4 }, 1.4 + k * 0.22));
      t.to(q("[data-g]"), { opacity: 0, duration: 0.5 }, 2.2).to(q("[data-row]"), { attr: { width: 408 }, stagger: 0.07, duration: 0.6, ease: "power3.inOut" }, 2.5).to(q("[data-side]"), { opacity: 1, x: 0, duration: 0.5 }, 2.9)
        .to(u.slice(1), { scale: 1, stagger: 0.18, duration: 0.45, ease: "back.out(2)" }, 3.5).to(u, { y: -12, stagger: 0.1, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 4.4);
    },
  },
  /* Custom platforms: pieces cut to fit, until nothing is left empty. */
  platforms: {
    art: <><rect x="180" y="100" width="440" height="440" rx="22" fill="none" stroke={ME} strokeOpacity=".35" strokeWidth="4" strokeDasharray="14 12" />{FIT.map(([x, y, w, h, c], i) => <g key={i} data-p><rect x={186 + x * 107 + 4} y={106 + y * 107 + 4} width={w * 107 - 8} height={h * 107 - 8} rx="14" fill={c} /></g>)}</>,
    build: (t, q) => {
      const p = q("[data-p]"), off = [[-190, -60], [150, -90], [260, 40], [170, 120], [-170, 90], [-300, -30], [60, 150]];
      p.forEach((e, i) => t.fromTo(e, { x: off[i][0], y: off[i][1], rotation: i % 2 ? 24 : -20, scale: 0.8, ...mid }, { x: off[i][0] * 0.9, y: off[i][1] * 0.9, duration: 0.8, ease: "sine.inOut" }, 0).to(e, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.7, ease: "back.out(1.4)" }, 0.8 + i * 0.28));
      t.to(p, { scale: 0.93, ...mid, duration: 0.16, stagger: 0.03 }, 3.6).to(p, { scale: 1, duration: 0.5, ease: "elastic.out(1,.5)", stagger: 0.03 }, 3.78);
    },
  },
  /* Web apps: one window, and people arriving from everywhere. */
  web: {
    art: <>{RING.map(([x, y], i) => <path key={i} data-l d={`M${x} ${y}L400 320`} pathLength={1} strokeDasharray="1 1" stroke={ME} strokeOpacity=".5" strokeWidth="5" />)}{RING.map(([x, y], i) => <At key={i} x={x} y={y}><g data-u transform="scale(.8)"><circle r="60" fill={i % 3 === 0 ? A : i % 3 === 1 ? B : ME} /><circle cy="-13" r="17" fill={BG} /><path d="M-31 34a31 29 0 0 1 62 0Z" fill={BG} /></g></At>)}
      <g data-w><rect x="230" y="190" width="340" height="260" rx="24" fill={ME} /><path d="M230 240H570" stroke={BG} strokeWidth="6" />{[0, 1, 2].map((i) => <circle key={i} cx={258 + i * 26} cy="216" r="8" fill={BG} />)}<rect x="262" y="272" width="126" height="146" rx="12" fill={A} />{[0, 1, 2].map((i) => <rect key={i} data-r x="410" y={276 + i * 38} width={[126, 90, 110][i]} height="16" rx="8" fill={BG} fillOpacity=".35" />)}<rect x="410" y="384" width="126" height="34" rx="17" fill={BG} /></g></>,
    build: (t, q) => { t.from(q("[data-w]"), { ...POP, duration: 0.7 }, 0).from(q("[data-r]"), { attr: { width: 0 }, stagger: 0.12, duration: 0.4 }, 0.5); q("[data-u]").forEach((u, i) => t.from(u, { ...POP }, 1 + i * 0.26).from(q("[data-l]")[i], { strokeDashoffset: 1, duration: 0.45, ease: "power2.inOut" }, 1.15 + i * 0.26).to(q("[data-w]"), { scale: 1 + (i + 1) * 0.012, ...mid, duration: 0.2 }, 1.55 + i * 0.26)); },
  },
  /* Mobile apps: the signal goes, the work goes on, then everything is sent. */
  mobile: {
    art: <><rect x="280" y="40" width="240" height="560" rx="44" fill={ME} /><rect x="296" y="56" width="208" height="528" rx="30" fill={BG} /><rect x="362" y="70" width="76" height="16" rx="8" fill={ME} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x="318" y={130 + i * 108} width="164" height="88" rx="16" fill={ME} fillOpacity=".18" /><At x={360} y={174 + i * 108}><g data-t><circle r="26" fill={A} /><Tick s={0.85} /></g></At><rect x="400" y={160 + i * 108} width="62" height="12" rx="6" fill={ME} /><rect x="400" y={180 + i * 108} width="40" height="10" rx="5" fill={ME} fillOpacity=".5" /></g>)}
      {[0, 1, 2, 3].map((i) => <rect key={i} data-s x={600 + i * 40} y={210 - i * 34} width="28" height={50 + i * 34} rx="8" fill={B} />)}<path data-x d="M586 104L752 270" stroke={ME} strokeWidth="12" strokeLinecap="round" opacity="0" />{[0, 1, 2, 3].map((i) => <circle key={i} data-f cx="360" cy={174 + i * 108} r="18" fill={A} opacity="0" />)}</>,
    build: (t, q) => {
      const s = q("[data-s]"), x = q("[data-x]");
      t.to([...s].reverse(), { opacity: 0.2, stagger: 0.14, duration: 0.2 }, 0.5).fromTo(x, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.1).from(q("[data-t]"), { ...POP, stagger: 0.55 }, 1.2)
        .to(x, { opacity: 0, duration: 0.2 }, 3.5).to(s, { opacity: 1, stagger: 0.12, duration: 0.2 }, 3.5);
      q("[data-f]").forEach((f, i) => t.fromTo(f, { attr: { cx: 360, cy: 174 + i * 108 }, opacity: 1 }, { attr: { cx: 672, cy: 160 }, duration: 0.7, ease: "power2.inOut", immediateRender: false }, 3.9 + i * 0.16).to(f, { opacity: 0, duration: 0.12 }, 4.55 + i * 0.16));
    },
  },
  /* Automation: a messy pile goes through, comes out in order. A person checks one. */
  ai: {
    art: <><circle data-g cx="330" cy="320" r="118" fill="none" stroke={ME} strokeWidth="26" strokeDasharray="46 28" /><circle cx="330" cy="320" r="70" fill={A} /><At x={330} y={320}><g data-ok><Tick s={2.1} /></g></At>{PAPERS.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><g data-p><rect x="-36" y="-46" width="72" height="92" rx="10" fill={i === 4 ? B : ME} />{[0, 1, 2].map((k) => <rect key={k} x="-22" y={-26 + k * 20} width={k === 2 ? 26 : 44} height="8" rx="4" fill={BG} fillOpacity=".45" />)}</g></g>)}</>,
    build: (t, q) => {
      t.fromTo(q("[data-g]"), { rotation: 0, ...mid }, { rotation: 360, duration: 6, ease: "none" }, 0).set(q("[data-ok]"), { scale: 0, ...mid }, 0);
      q("[data-p]").forEach((p, i) => { const [x, y] = PAPERS[i], mess = { x: 90 + rnd(i) * 80 - x, y: 170 + rnd(i + 20) * 300 - y }, at = 0.6 + i * 0.34 + (i > 4 ? 0.7 : 0);
        t.fromTo(p, { ...mess, rotation: rnd(i + 40) * 120 - 60, scale: 1, ...mid }, { ...mess, rotation: `+=${i % 2 ? 8 : -8}`, duration: at, ease: "sine.inOut" }, 0).to(p, { x: 330 - x, y: 320 - y, rotation: 0, scale: 0.55, duration: 0.45, ease: "power2.in" }, at).to(p, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.3)" }, at + (i === 4 ? 1.05 : 0.5)); });
      t.to(q("[data-ok]"), { scale: 1, duration: 0.4, ease: "back.out(3)" }, 2.5);
    },
  },
  /* Integrations: four tools that never spoke, now joined. One entry reaches all of them. */
  integrations: {
    art: <><path data-l d="M170 150H630V490H170Z" pathLength={1} strokeDasharray="1 1" fill="none" stroke={ME} strokeWidth="16" strokeLinejoin="round" />
      <At x={170} y={150}><g data-n><circle r="92" fill={ME} /></g></At><At x={630} y={150}><g data-n><rect x="-84" y="-84" width="168" height="168" rx="26" fill={A} /></g></At><At x={630} y={490}><g data-n><path d="M0-98L100 78H-100Z" fill={ME} stroke={ME} strokeWidth="22" strokeLinejoin="round" /></g></At><At x={170} y={490}><g data-n><rect x="-72" y="-72" width="144" height="144" rx="24" fill={B} transform="rotate(45)" /></g></At>
      {LINKS.map(([x, y], i) => <At key={i} x={x} y={y + (i === 2 ? 22 : 0)}><g data-ok><Tick s={1.7} /></g></At>)}<circle data-b cx="170" cy="150" r="26" fill={BG} stroke={ME} strokeWidth="10" opacity="0" /></>,
    build: (t, q) => {
      const n = q("[data-n]"), b = q("[data-b]"), ok = q("[data-ok]");
      t.fromTo(n, { x: (i) => [-50, 50, 60, -60][i], y: (i) => [-30, 20, 40, -20][i], rotation: (i) => [0, 16, -14, 20][i], ...mid }, { x: 0, y: 0, rotation: 0, duration: 0.9, ease: "power3.inOut" }, 0.3).from(q("[data-l]"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut" }, 0.9)
        .set(ok, { scale: 0, ...mid }, 0).set(b, { attr: { cx: 170, cy: 150 }, opacity: 1 }, 2);
      [0, 1, 2, 3].forEach((i) => { const at = 2 + i * 0.65; if (i) t.to(b, { attr: { cx: LINKS[i][0], cy: LINKS[i][1] }, duration: 0.5, ease: "power2.inOut" }, at - 0.5); t.to(n[i], { scale: 1.12, duration: 0.12 }, at).to(n[i], { scale: 1, duration: 0.5, ease: "elastic.out(1,.5)" }, at + 0.12).to(ok[i], { scale: 1, duration: 0.35, ease: "back.out(3)" }, at + 0.1); });
      t.to(b, { opacity: 0, duration: 0.2 }, 4.1);
    },
  },
  /* Data: loose dots become a picture you can read. */
  data: {
    art: <>{BARS.map(([x, y, c], i) => <circle key={i} data-d cx={x} cy={y} r="22" fill={c === 5 ? A : c % 2 ? B : ME} />)}<path data-l d="M150 390L250 282L350 336L450 174L550 228L650 66" pathLength={1} strokeDasharray="1 1" fill="none" stroke={ME} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" /></>,
    build: (t, q) => {
      q("[data-d]").forEach((d, i) => { const x = 60 + rnd(i) * 680, y = 60 + rnd(i + 70) * 520; t.fromTo(d, { attr: { cx: x, cy: y } }, { attr: { cx: x + rnd(i + 9) * 70 - 35, cy: y + rnd(i + 5) * 70 - 35 }, duration: 1.2, ease: "sine.inOut" }, 0).to(d, { attr: { cx: BARS[i][0], cy: BARS[i][1] }, duration: 0.9, ease: "power3.inOut" }, 1.2 + BARS[i][2] * 0.18); });
      t.from(q("[data-l]"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut" }, 3.2);
    },
  },
  /* Discover: follow the tangle, find the place where it breaks. */
  discover: {
    art: <><path data-l d={SCRIBBLE} pathLength={1} strokeDasharray="1 1" fill="none" stroke={ME} strokeWidth="14" strokeLinecap="round" /><At x={470} y={510}><g data-hit><circle r="34" fill={A} /><path d="M0-15V3M0 14V15" stroke={BG} strokeWidth="9" strokeLinecap="round" /></g></At><g data-lens transform="translate(470 510)"><circle r="82" fill={ME} fillOpacity=".12" stroke={ME} strokeWidth="14" /><path d="M60 60L118 118" stroke={ME} strokeWidth="26" strokeLinecap="round" /></g></>,
    build: (t, q) => {
      const l = q("[data-l]")[0] as unknown as SVGPathElement, lens = q("[data-lens]")[0], long = l.getTotalLength(), s = { v: 0 }, STOP = 0.665;
      t.fromTo(s, { v: 0 }, { v: 1, duration: 3, ease: "power1.inOut", onUpdate: () => { l.style.strokeDashoffset = String(1 - s.v); const p = l.getPointAtLength(s.v * long); lens.setAttribute("transform", `translate(${p.x} ${p.y})`); } }, 0)
        .to(s, { v: STOP, duration: 1, ease: "power2.inOut", onUpdate: () => { const p = l.getPointAtLength(s.v * long); l.style.strokeDashoffset = "0"; lens.setAttribute("transform", `translate(${p.x + (470 - p.x) * Math.min(1, (1 - s.v) / (1 - STOP))} ${p.y + (510 - p.y) * Math.min(1, (1 - s.v) / (1 - STOP))})`); } }, 3.3)
        .from(q("[data-hit]"), { ...POP }, 4.2).to(q("[data-hit]"), { scale: 1.25, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" }, 4.7);
    },
  },
  /* Design: move a block on paper, before anything is built. */
  design: {
    art: <><rect x="130" y="70" width="540" height="480" rx="26" fill="none" stroke={ME} strokeWidth="8" /><path d="M130 134H670" stroke={ME} strokeWidth="8" />{[0, 1, 2].map((i) => <circle key={i} cx={166 + i * 30} cy="102" r="9" fill={ME} />)}{[[162, 166, 230, 352], [424, 166, 214, 160], [424, 358, 214, 160]].map(([x, y, w, h], i) => <g key={i}><rect x={x} y={y} width={w} height={h} rx="16" fill="none" stroke={ME} strokeOpacity=".5" strokeWidth="4" strokeDasharray="12 10" /><g data-b><rect x={x} y={y} width={w} height={h} rx="16" fill={[ME, A, B][i]} /></g></g>)}<g data-h transform="translate(560 470)"><Hand /></g></>,
    build: (t, q) => {
      const b = q("[data-b]"), h = q("[data-h]");
      t.from(b, { ...POP, stagger: 0.22 }, 0.2).fromTo(h, { x: 720, y: 600, opacity: 0 }, { x: 540, y: 250, opacity: 1, duration: 0.8, ease: "power2.inOut" }, 0.7).to(b[1], { scale: 0.92, rotation: 4, ...mid, duration: 0.2 }, 1.7)
        .to(b[1], { y: 192, duration: 0.9, ease: "power2.inOut" }, 1.95).to(h, { y: 442, duration: 0.9, ease: "power2.inOut" }, 1.95).to(b[2], { y: -192, duration: 0.6, ease: "power3.inOut" }, 2.2).to(b[1], { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(3)" }, 2.9).to(h, { x: 690, y: 560, duration: 0.7, ease: "power2.inOut" }, 3.4).to(b, { scale: 0.95, ...mid, duration: 0.14, stagger: 0.05 }, 3.8).to(b, { scale: 1, duration: 0.5, ease: "elastic.out(1,.5)", stagger: 0.05 }, 3.95);
    },
  },
  /* Build: a wall that grows row by row, each one ready to stand on. */
  build: {
    art: <>{WALL.map(([x, y, w], i) => <g key={i} data-b><rect x={114 + x * 82} y={454 - y * 98} width={w * 82 - 8} height="90" rx="14" fill={i % 4 === 1 ? A : i % 5 === 3 ? B : ME} /></g>)}{["Week 2", "Week 4", "Week 6", "Week 8"].map((w, y) => <g key={w} data-w><text x="634" y={510 - y * 98} fontSize="32" fontWeight="600" letterSpacing="-1" fill={ME}>{w}</text></g>)}<path d="M90 562H716" stroke={ME} strokeWidth="8" strokeLinecap="round" /></>,
    build: (t, q) => { const b = q("[data-b]"); WALL.forEach(([, y], i) => t.from(b[i], { y: -620, duration: 0.55, ease: "bounce.out" }, 0.1 + i * 0.22 + y * 0.35)); q("[data-w]").forEach((w, y) => t.from(w, { opacity: 0, x: -24, duration: 0.35 }, 1.15 + y * 1.01)); },
  },
  /* Launch: one switch, on the day you choose. */
  launch: {
    art: <>{Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; return <circle key={i} data-c cx={Math.round(400 + 345 * Math.cos(a))} cy={Math.round(320 + 255 * Math.sin(a))} r={i % 3 ? 12 : 18} fill={i % 2 ? A : B} />; })}<rect x="170" y="195" width="460" height="250" rx="125" fill={ME} fillOpacity=".22" /><rect data-on x="170" y="195" width="460" height="250" rx="125" fill={A} /><g data-k><circle cx="505" cy="320" r="100" fill={ME} /><At x={505} y={320}><g data-ok><Tick s={2.4} /></g></At></g></>,
    build: (t, q) => {
      const k = q("[data-k]");
      t.set(k, { x: -210 }, 0).set(q("[data-on]"), { opacity: 0 }, 0).set(q("[data-ok]"), { scale: 0, ...mid }, 0).set(q("[data-c]"), { opacity: 0 }, 0).to(k, { x: -224, duration: 0.5, ease: "power2.inOut" }, 0.7).to(k, { x: 0, duration: 0.55, ease: "back.out(1.4)" }, 1.25).to(q("[data-on]"), { opacity: 1, duration: 0.3 }, 1.35).to(q("[data-ok]"), { scale: 1, duration: 0.45, ease: "back.out(3)" }, 1.7);
      q("[data-c]").forEach((c, i) => { const a = (i / 18) * Math.PI * 2; t.fromTo(c, { x: -200 * Math.cos(a), y: -150 * Math.sin(a), scale: 0.2, ...mid }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.8, ease: "expo.out", immediateRender: false }, 1.5).to(c, { y: 16 * (i % 2 ? 1 : -1), duration: 0.9, yoyo: true, repeat: 1, ease: "sine.inOut" }, 2.4); });
    },
  },
  /* Run: we notice the one light that goes out, and bring it back. */
  run: {
    art: <>{Array.from({ length: 24 }, (_, i) => <At key={i} x={150 + (i % 6) * 100} y={170 + Math.floor(i / 6) * 100}><g data-d><circle r="34" fill={i === 15 ? A : ME} /></g></At>)}<At x={450} y={370}><circle data-r r="62" fill="none" stroke={A} strokeWidth="12" /><g data-ok><Tick s={1.2} /></g></At></>,
    build: (t, q) => {
      const d = q("[data-d]"), bad = d[15].firstElementChild!;
      t.set(bad, { attr: { fill: "currentColor" } }, 0).set(q("[data-ok]"), { scale: 0, ...mid }, 0).set(q("[data-r]"), { opacity: 0 }, 0);
      d.forEach((e, i) => t.to(e, { scale: 1.14, ...mid, duration: 0.2, yoyo: true, repeat: 1 }, 0.2 + ((i % 6) + Math.floor(i / 6)) * 0.09));
      t.to(d[15], { scale: 0.45, opacity: 0.4, duration: 0.3 }, 1.6).fromTo(q("[data-r]"), { scale: 4.5, opacity: 0, ...mid }, { scale: 1, opacity: 1, duration: 0.8, ease: "power3.inOut", immediateRender: false }, 1.9).set(bad, { attr: { fill: "var(--a)" } }, 2.8).to(d[15], { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(3)" }, 2.8).to(q("[data-ok]"), { scale: 1, duration: 0.4, ease: "back.out(3)" }, 3);
      d.forEach((e, i) => { if (i !== 15) t.to(e, { scale: 1.14, duration: 0.2, yoyo: true, repeat: 1 }, 3.4 + Math.hypot((i % 6) - 3, Math.floor(i / 6) - 2) * 0.13); });
    },
  },
  /* Case studies: who it is for, the mess before, the order after. */
  who: {
    art: <>{[[118, 430, 1.6], [262, 330, 1.9], [420, 400, 2.5], [585, 330, 1.9], [704, 430, 1.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g data-u><circle cy="-26" r="33" fill={BG} /><path d="M-54 56a54 52 0 0 1 108 0Z" fill={BG} /><Person c={[B, ME, A, ME, B][i]} /></g></g>)}</>,
    build: (t, q) => q("[data-u]").forEach((u, i) => t.from(u, { y: 260, duration: 0.7, ease: "back.out(1.3)" }, i * 0.14).to(u, { y: -13, duration: 0.32, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.3 + i * 0.16).to(u, { rotation: i % 2 ? 5 : -5, transformOrigin: "50% 100%", duration: 0.5, yoyo: true, repeat: 1, ease: "sine.inOut" }, 2.7)),
  },
  before: {
    art: <><path data-l d="M150 170C360 420 420 60 640 200S300 420 500 340S200 640 140 520S560 420 650 500S300 200 230 350S420 640 390 530" pathLength={1} strokeDasharray="1 1" fill="none" stroke={ME} strokeOpacity=".4" strokeWidth="6" />{NOTES.map(([x, y, r, w], i) => <At key={i} x={x} y={y} r={r}><g data-n><rect x={-w / 2} y="-44" width={w} height="88" rx="12" fill={i % 3 === 0 ? A : i % 3 === 1 ? ME : B} /><rect x={-w / 2 + 18} y="-18" width={w * 0.6} height="11" rx="5" fill={BG} fillOpacity=".6" /><rect x={-w / 2 + 18} y="6" width={w * 0.4} height="11" rx="5" fill={BG} fillOpacity=".6" /></g></At>)}</>,
    build: (t, q) => { q("[data-n]").forEach((n, i) => t.from(n, { scale: 0, rotation: 70 - i * 20, ...mid, duration: 0.45, ease: "back.out(1.8)" }, i * 0.17).to(n, { x: rnd(i) * 70 - 35, y: rnd(i + 3) * 60 - 30, rotation: rnd(i + 6) * 24 - 12, duration: 1.5, ease: "sine.inOut" }, 1.7).to(n, { x: rnd(i + 11) * 60 - 30, y: rnd(i + 13) * 60 - 30, rotation: rnd(i + 16) * 24 - 12, duration: 1.5, ease: "sine.inOut" }, 3.2)); t.from(q("[data-l]"), { strokeDashoffset: 1, duration: 3.6, ease: "none" }, 0.6); },
  },
  now: {
    art: <>{[0, 1, 2, 3].map((i) => <At key={i} x={400} y={128 + i * 128}><g data-n><rect x="-270" y="-52" width="540" height="104" rx="18" fill={i === 0 ? A : ME} /><rect x="-160" y="-20" width={[250, 200, 280, 220][i]} height="14" rx="7" fill={BG} /><rect x="-160" y="8" width={[150, 170, 120, 190][i]} height="12" rx="6" fill={BG} fillOpacity=".45" /></g><g transform="translate(-215 0)"><g data-ok><circle r="28" fill={BG} /><Tick s={0.85} c="#fff" /></g></g></At>)}</>,
    build: (t, q) => { q("[data-n]").forEach((n, i) => t.from(n, { x: i % 2 ? 420 : -420, y: rnd(i) * 160 - 80, rotation: i % 2 ? 30 : -24, opacity: 0, ...mid, duration: 0.8, ease: "power3.inOut" }, i * 0.2)); q("[data-ok]").forEach((o, i) => t.from(o, { ...POP }, 1.5 + i * 0.35).to(q("[data-n]")[i], { scale: 1.04, ...mid, duration: 0.16, yoyo: true, repeat: 1 }, 1.55 + i * 0.35)); },
  },
  /* Stories: the light comes on over an empty chair, and the camera starts. */
  chair: {
    art: <><path data-beam d="M300 40H380L590 560H90Z" fill={A} fillOpacity=".22" /><path d="M286 18H394L380 56H300Z" fill={ME} />
      <ellipse data-spot cx="340" cy="560" rx="250" ry="34" fill={A} />
      <g data-seat><path d="M250 545L430 395M430 545L250 395" stroke={ME} strokeWidth="18" strokeLinecap="round" /><path d="M246 400V230M434 400V230" stroke={ME} strokeWidth="18" strokeLinecap="round" /><rect x="232" y="222" width="216" height="84" rx="14" fill={B} /><rect x="222" y="382" width="236" height="34" rx="14" fill={B} /><path d="M222 340H272M408 340H458" stroke={ME} strokeWidth="18" strokeLinecap="round" /></g>
      <g data-cam><path d="M660 420L606 570M660 420L714 570M660 420V570" stroke={ME} strokeWidth="14" strokeLinecap="round" /><rect x="596" y="300" width="150" height="110" rx="20" fill={ME} /><path d="M600 340L548 312V398L600 370Z" fill={ME} /><circle cx="636" cy="276" r="34" fill={ME} /><circle cx="708" cy="276" r="34" fill={ME} /><g data-reel><circle cx="636" cy="276" r="12" fill={BG} /></g><circle data-rec cx="714" cy="336" r="13" fill="#ff5a4f" /></g></>,
    build: (t, q) => {
      const light = [...q("[data-beam]"), ...q("[data-spot]")];
      t.from(q("[data-seat]"), { y: -520, duration: 0.8, ease: "bounce.out" }, 0.2).from(q("[data-cam]"), { x: 330, duration: 0.9 }, 0.7)
        .fromTo(light, { opacity: 0 }, { keyframes: { opacity: [0, 1, 0.1, 1, 0.4, 1] }, duration: 0.7, ease: "none" }, 1.6)
        .fromTo(q("[data-rec]"), { opacity: 0.15 }, { opacity: 1, duration: 0.45, repeat: 7, yoyo: true, ease: "steps(1)" }, 2.4)
        .to(q("[data-seat]"), { rotation: -3, transformOrigin: "50% 100%", duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, 3);
    },
  },
} satisfies Record<string, Motif>;
export type MotifName = keyof typeof MOTIFS;

export function MotifArt({ name, bg, a, b, className }: { name: MotifName; bg: string; a: string; b: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePlay(ref, (t, q) => {
    const m: Motif = MOTIFS[name];
    m.build(t, q);
    const end = t.duration(), svg = q("svg");
    t.fromTo(svg, { scale: 0.97 }, { scale: 1.03, duration: end + 1.6, ease: "none" }, 0).to(svg, { opacity: 0, duration: 0.3 }, end + 1.3).set(svg, { opacity: 1 });
  });
  return <div ref={ref} aria-hidden="true" className={className} style={{ "--bg": bg, "--a": a, "--b": b } as React.CSSProperties}><svg viewBox="0 0 800 640" className="size-full overflow-visible">{MOTIFS[name].art}</svg></div>;
}
