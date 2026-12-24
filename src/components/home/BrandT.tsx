"use client";

import { type RefObject } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

// The mark's geometry at full width: N concentric routed lines per side. Bars run to the edges,
// stems drop to the bottom and fade. Top bar = largest radius = stem nearest the centre.
const W = 1600, H = 1000, CX = W / 2, GAP = 10, N = 9, S = 15, R0 = 30;
const RMAX = R0 + (N - 1) * S;
const ARC_X = CX - GAP - RMAX; // shared arc centre for the left half
const ARC_Y = 200 + RMAX;

function linePath(k: number, side: 1 | -1) {
  const r = R0 + k * S;
  const fx = (x: number) => (side === 1 ? x : W - x);
  // Bottom → up the stem → round the corner → out to the edge.
  return `M${fx(ARC_X + r)} ${H}V${ARC_Y}A${r} ${r} 0 0 ${side === 1 ? 0 : 1} ${fx(ARC_X)} ${ARC_Y - r}H${fx(0)}`;
}

const PATHS = Array.from({ length: N }, (_, k) => [linePath(k, 1), linePath(k, -1)] as const);

function Line({ d, p, k }: { d: string; p: MotionValue<number>; k: number }) {
  const start = (N - 1 - k) * 0.03; // inner (lower) lines lead, outer follow
  const pathLength = useTransform(p, [start, start + 0.62], [0, 1]);
  return <motion.path d={d} style={{ pathLength }} />;
}

/* Interlude after the hero: the T forms as it scrolls in, stays behind the first chapter, then retracts.
   Place as the first child of the wrapper whose top is where the drawing should begin. */
export function BrandBackdrop({ wrap }: { wrap: RefObject<HTMLDivElement | null> }) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  // shortcut: plain scrollY maths (useScroll({target}) timelines misbehaved in the hero); assumes wrap's offsetTop is stable.
  const local = useTransform(scrollY, (y) => {
    const el = wrap.current;
    return el ? (y - el.offsetTop) / window.innerHeight : -99; // in viewport heights; -99 = not mounted yet, keep hidden
  });
  // Forms, stays (dimmed) behind the "problem" chapter, then retracts the way it came as that chapter leaves.
  const draw = useTransform(local, [-1.25, 0.1, 1.55, 2.0], [0, 1, 1, 0]); // -1.25 ≈ the hero's last road sign leaving
  const shown = useTransform(local, [-1.3, -1.25, 2.0, 2.05], [0, 1, 1, 0]); // fixed layer: hidden outside its stretch (also for reduced motion)
  const dim = useTransform(local, [0.5, 0.9], [1, 0.3]);
  const glow = useTransform(local, [-0.3, 0.1, 1.55, 1.9], [0, 1, 1, 0]);

  return (
    <motion.div aria-hidden="true" style={{ opacity: shown }} className="pointer-events-none fixed inset-x-0 top-0 h-svh overflow-hidden">
      <motion.div style={reduced ? undefined : { opacity: glow }} className="absolute inset-0 bg-[radial-gradient(35%_40%_at_50%_28%,rgba(59,91,255,0.25),transparent_70%)]" />
      <motion.svg style={reduced ? undefined : { opacity: dim }} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="bt-color" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2="0">
            <stop offset="0" stopColor="#7fd4ff" />
            <stop offset="0.5" stopColor="#6a9bff" />
            <stop offset="1" stopColor="#3b5bff" />
          </linearGradient>
          <linearGradient id="bt-fade" gradientUnits="userSpaceOnUse" x1="0" y1={ARC_Y - RMAX} x2="0" y2={H}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.35" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="bt-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
            <rect width={W} height={H} fill="url(#bt-fade)" />
          </mask>
        </defs>
        <g mask="url(#bt-mask)" fill="none" stroke="url(#bt-color)" strokeWidth={1.6} vectorEffect="non-scaling-stroke" strokeLinecap="round">
          {PATHS.map(([l, r], k) =>
            reduced ? (
              <g key={k}><path d={l} /><path d={r} /></g>
            ) : (
              <g key={k}><Line d={l} p={draw} k={k} /><Line d={r} p={draw} k={k} /></g>
            ),
          )}
        </g>
      </motion.svg>
    </motion.div>
  );
}
