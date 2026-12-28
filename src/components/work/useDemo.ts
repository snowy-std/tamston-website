import { useEffect, useRef, useState, type RefObject } from "react";
import { useInView, useReducedMotion } from "motion/react";

/** A hands-on demo that plays by itself until the visitor takes over: it waits while the mouse moves over it and stops for good on a click, touch or key. */
export function useDemo(ref: RefObject<HTMLElement | null>, step: () => void, ms = 1500) {
  const still = useReducedMotion(), seen = useInView(ref, { amount: 0.3 }), moved = useRef(0);
  const [mine, setMine] = useState(false), auto = !mine && !still && seen;
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => { if (Date.now() - moved.current > 4000) { clearInterval(id); step(); } }, ms);
    return () => clearInterval(id);
  });
  const stop = () => setMine(true);
  // Scrolling sends mouse events too; only a real move has a distance.
  return { auto, hands: { onPointerDownCapture: stop, onKeyDownCapture: stop, onPointerMove: (e: React.PointerEvent) => { if (e.movementX || e.movementY) moved.current = Date.now(); } } };
}
