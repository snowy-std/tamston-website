"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

/**
 * A dark curtain with a curved edge rises over the old page, says where you are going, and lifts off the new one.
 * It listens for clicks on ordinary links, so no link on the site needs to know about it.
 */
export function PageTransition({ names }: { names: Record<string, string> }) {
  const path = usePathname(), router = useRouter();
  const root = useRef<HTMLDivElement>(null), stage = useRef<"idle" | "covering" | "covered">("idle"), lift = useRef(() => {});
  const [label, setLabel] = useState("");

  useEffect(() => {
    const el = root.current!, shape = el.querySelector("path")!, word = el.querySelector("[data-word]")!, s = { top: 100, bottom: 100, up: 0, down: 0 };
    const draw = () => shape.setAttribute("d", `M0 ${s.top}Q50 ${s.top - s.up} 100 ${s.top}V${s.bottom}Q50 ${s.bottom + s.down} 0 ${s.bottom}Z`);
    let rescue = 0;
    lift.current = () => {
      clearTimeout(rescue);
      gsap.set("#main", { clearProps: "transform" });
      gsap.timeline({ onUpdate: draw, onComplete: () => { stage.current = "idle"; el.style.visibility = "hidden"; } })
        .to(word, { yPercent: -110, duration: 0.3, ease: "power3.in" }, 0.05)
        .to(s, { bottom: 0, duration: 0.5, ease: "power3.inOut" }, 0.15)
        .to(s, { keyframes: { down: [0, 20, 0] }, duration: 0.5, ease: "none" }, 0.15);
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.pathname === location.pathname) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // Runs before Next's own link handler, which steps back when the click is already handled.
      e.preventDefault();
      if (stage.current !== "idle") return;
      stage.current = "covering";
      const href = a.pathname + a.search + a.hash;
      setLabel(names[a.pathname] ?? "");
      Object.assign(s, { top: 100, bottom: 100, up: 0, down: 0 });
      el.style.visibility = "visible";
      gsap.timeline({ onUpdate: draw, onComplete: () => { stage.current = "covered"; rescue = window.setTimeout(() => lift.current(), 8000); router.push(href); } })
        .to(s, { top: 0, duration: 0.45, ease: "power3.inOut" }, 0)
        .to(s, { keyframes: { up: [0, 20, 0] }, duration: 0.45, ease: "none" }, 0)
        .to("#main", { y: -40, duration: 0.45, ease: "power3.inOut" }, 0)
        .fromTo(word, { yPercent: 110 }, { yPercent: 0, duration: 0.35, ease: "power3.out" }, 0.2);
    };
    document.addEventListener("click", onClick, true);
    return () => { clearTimeout(rescue); document.removeEventListener("click", onClick, true); };
  }, [names, router]);

  useEffect(() => { if (stage.current === "covered") lift.current(); }, [path]);

  return (
    <div ref={root} aria-hidden="true" className="invisible fixed inset-0 z-[55] text-white">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible text-[#0e0d0b]"><path fill="currentColor" /></svg>
      <div className="absolute inset-0 grid place-items-center px-4"><span className="overflow-clip pb-[0.16em]"><span data-word className="block text-center text-[clamp(3.4rem,10vw,10rem)] leading-none font-bold tracking-[-0.055em]">{label}</span></span></div>
    </div>
  );
}
