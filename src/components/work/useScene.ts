"use client";

import { useRef } from "react";
import { usePlay } from "@/lib/usePlay";

/** Plays a product sequence over and over while it is on screen. The markup must already show the finished state. */
export function useScene(build: (tl: gsap.core.Timeline) => void) {
  const ref = useRef<HTMLDivElement>(null);
  usePlay(ref, (t) => { build(t); t.to({}, { duration: 2 }); });
  return ref;
}

export const STAGE = "flex items-center py-20 sm:py-28";
