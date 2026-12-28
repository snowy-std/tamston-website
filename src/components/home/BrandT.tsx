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

/** The T across the whole stage. Each line has a length of 1, so a parent can draw it by moving its dash. */
export function BrandT() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="bt-fade" gradientUnits="userSpaceOnUse" x1="0" y1={ARC_Y} x2="0" y2={H * 0.6}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id="bt-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#bt-fade)" /></mask>
      </defs>
      <g mask="url(#bt-mask)" fill="none" stroke="#121316" strokeWidth={2.5}>
        {PATHS.map((pair, k) => pair.map((d) => <path key={d} data-tline={k} d={d} pathLength={1} strokeDasharray="1 1" />))}
      </g>
    </svg>
  );
}
