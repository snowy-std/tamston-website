"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, type MotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, useVelocity } from "motion/react";
import Hyperspeed from "@/components/reactbits/Hyperspeed";
import FloatingLines from "@/components/reactbits/FloatingLines";
import ShinyText from "@/components/reactbits/ShinyText";
import { Faq } from "@/components/home/Faq";
import { BrandBackdrop } from "@/components/home/BrandT";
import { BriefForm } from "@/components/contact/BriefForm";
import { ChaosStage, Ownership, ProcessStack, Services, SystemDiagram } from "@/components/home/Chapters";
import { Button } from "@/components/shared/Button";
import { SERVICES, SITE } from "@/content/site";

const useLive = () => {
  const reduced = useReducedMotion();
  const [live, setLive] = useState(false);
  useEffect(() => {
    // shortcut: phones and low-core devices get a still frame; revisit after real-device testing.
    setLive(!reduced && matchMedia("(min-width: 768px)").matches && (navigator.hardwareConcurrency ?? 8) >= 4);
  }, [reduced]);
  return live;
};

/* Opening shot: React Bits Hyperspeed in brand colours. Scrolling (or holding) puts the foot down. */
const SIGN_START = 0.16, SIGN_SPAN = 0.118; // six signs, the last gone by ~0.9 (BrandT starts right after)

function Sign({ p, i, name, tags }: { p: MotionValue<number>; i: number; name: string; tags: string[] }) {
  const a = SIGN_START + i * SIGN_SPAN, w = SIGN_SPAN * 1.25;
  const at = [a, a + w * 0.35, a + w * 0.7, a + w];
  const opacity = useTransform(p, at, [0, 1, 1, 0]);
  const scale = useTransform(p, [a, a + w], [0.55, 1.9]);
  const filter = useTransform(p, at, ["blur(10px)", "blur(0px)", "blur(0px)", "blur(14px)"]);
  return (
    <motion.div aria-hidden="true" style={{ opacity, scale, filter }} className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
      <span className="font-mono text-xs tracking-[0.25em] text-signal-2">{tags.join("  ·  ").toUpperCase()}</span>
      <span className="mt-4 text-[clamp(2.75rem,8vw,7.5rem)] leading-none font-medium tracking-[-0.045em]">{name}</span>
    </motion.div>
  );
}

function Opening() {
  const ref = useRef<HTMLElement>(null);
  const live = useLive();
  const reduced = useReducedMotion();
  const [boost, setBoost] = useState(false);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  // Hero sits at the page top, so progress is plain scrollY over its pinned length.
  // shortcut: replaces useScroll({target}) whose accelerated timeline brought the title back mid-scroll; revisit if motion fixes it.
  const p = useTransform(scrollY, (y) => {
    const el = ref.current;
    return el ? Math.min(1, Math.max(0, y / (el.offsetHeight - window.innerHeight))) : 0;
  });

  useMotionValueEvent(velocity, "change", (v) => {
    if (Math.abs(v) < 250) return;
    setBoost(true);
    clearTimeout(idle.current);
    idle.current = setTimeout(() => setBoost(false), 260);
  });
  useEffect(() => () => clearTimeout(idle.current), []);

  // The title flies past the camera, then the road fades to black and the story continues.
  // Title pushes forward and dissolves quickly; the copy and button step aside first.
  const titleScale = useTransform(p, [0, 0.18], [1, 1.45]);
  const titleOpacity = useTransform(p, [0, 0.02, 0.14], [1, 1, 0]);
  const titleBlur = useTransform(p, [0.01, 0.12], ["blur(0px)", "blur(16px)"]);
  const restOpacity = useTransform(p, [0, 0.035], [1, 0]);
  const restY = useTransform(p, [0, 0.035], [0, 24]);
  const roadOpacity = useTransform(p, [0.86, 1], [1, 0]);
  const hint = useTransform(p, [0, 0.05], [1, 0]);

  return (
    <section ref={ref} aria-label="Introduction" className="relative h-[360svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div aria-hidden="true" style={{ opacity: roadOpacity }} className="absolute inset-0">
          {live ? (
            <Hyperspeed
              curve="gentle"
              fov={80}
              boostFov={120}
              boost={4}
              glow={0.8}
              density={46}
              dust={0}
              steer={0.25}
              roadColor="#060607"
              lineColor="#1d1f27"
              tailColors={["#3b5bff", "#2338c9", "#7b90ff"]}
              headColors={["#ffffff", "#d4daff", "#8f9ab8"]}
              poleColors={["#3b5bff"]}
              boosting={boost}
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(60%_40%_at_50%_58%,#1b2a7a_0%,#0a0d1f_45%,#050506_80%)]" />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_45%,rgba(5,5,6,0.75),transparent_75%)]" />
        </motion.div>

        <div
          className="pointer-events-none relative flex h-full flex-col items-center justify-center px-5 text-center"
        >
          <motion.h1 style={reduced ? undefined : { scale: titleScale, opacity: titleOpacity, filter: titleBlur }} className="text-[clamp(1.75rem,8vw,6.5rem)] leading-[1] font-medium tracking-[-0.045em]">
            {/* React Bits ShinyText: a headlight sweep that crosses the title on a slow loop. Two fixed lines. */}
            <span className="block whitespace-nowrap">
              <ShinyText color="#c4c8d2" shineColor="#ffffff" speed={3.2} delay={1.6} shineWidth={30} glow={0.25}>
                We build the road
              </ShinyText>
            </span>
            <span className="block whitespace-nowrap">
              <ShinyText color="#c4c8d2" shineColor="#ffffff" speed={3.2} delay={1.6} shineWidth={30} glow={0.25}>
                your business
              </ShinyText>{" "}
              <ShinyText color="#4a68ff" shineColor="#dbe2ff" speed={3.2} delay={1.6} shineWidth={30} glow={0.5}>
                runs on.
              </ShinyText>
            </span>
          </motion.h1>
          <motion.div style={reduced ? undefined : { opacity: restOpacity, y: restY }}>
            <p className="lede mx-auto mt-8 max-w-xl text-fg/75">Custom platforms, apps and automation for growing companies. Owned entirely by you.</p>
          </motion.div>
          <motion.div style={reduced ? undefined : { opacity: restOpacity, y: restY }} className="pointer-events-auto mt-10">
            <Button href="/contact">Start a project</Button>
          </motion.div>
        </div>

        {/* The drive: each service grows from the centre and passes the camera, like a sign at speed. */}
        {!reduced && SERVICES.map((sv, i) => <Sign key={sv.id} p={p} i={i} name={sv.name} tags={sv.tags} />)}

        <motion.p style={{ opacity: hint }} className="pointer-events-none absolute inset-x-0 bottom-8 hidden text-center text-sm text-fg/55 md:block">
          Scroll to drive. Hold anywhere to accelerate.
        </motion.p>
      </div>
    </section>
  );
}

/* A pinned "shot": the text fades and un-blurs in, holds, then leaves. */
/* End credits: React Bits Floating Lines in brand blue behind the final call. */
function Credits() {
  const live = useLive();
  return (
    <section aria-labelledby="credits-title" className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 py-32">
      <div aria-hidden="true" className="absolute inset-0">
        {live && (
          <FloatingLines
            linesGradient={["#2338c9", "#3b5bff", "#7fd4ff"]}
            enabledWaves={["top", "bottom"]}
            animationSpeed={0.5}
            brightness={0.6}
            interactive={false}
            parallax={false}
            clickSwirl={false}
          />
        )}
        {/* Darken behind the form so the fields stay readable. */}
        <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_50%,rgba(7,8,10,0.8),rgba(7,8,10,0.3)_70%,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night to-transparent" />
      </div>
      <motion.div initial={{ opacity: 0, y: 40, filter: "blur(12px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1 }} className="relative w-full max-w-4xl">
        <h2 id="credits-title" className="title-xl text-center text-balance">
          Have a system worth <span className="accent signal-text">building?</span>
        </h2>
        <p className="lede mx-auto mt-6 mb-16 max-w-xl text-center text-fg/75">Every project starts with a fixed-price discovery that you keep, whether or not we build.</p>
        <BriefForm />
      </motion.div>
    </section>
  );
}

/* A story beat: text and optional stage are pinned together, text dead-centre on the stage.
   It reveals once on the way in and simply scrolls away at the end (no fade-out, so it doesn't read like slides). */
function Scene({ children, label, stage }: { children: ReactNode; label?: string; stage?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const stageOpacity = useTransform(p, [0.12, 0.35], [0, 1]);

  return (
    <section ref={ref} aria-label={label} className="relative h-[115svh]">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden px-5 text-center">
        {stage && <motion.div style={reduced ? undefined : { opacity: stageOpacity }} className="pointer-events-none absolute inset-0">{stage}</motion.div>}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-5xl"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

const line = "text-[clamp(2.4rem,6.4vw,6rem)] leading-[1] font-medium tracking-[-0.045em] text-balance";

export function Film() {
  const ref = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Where the road ends, a horizon glow carries the colour through to the end credits.
  const glow = useTransform(scrollYProgress, [0.2, 0.35, 1], [0, 0.45, 1]);

  return (
    <div ref={ref} className="relative bg-night">
      <Opening />
      <div ref={story} className="relative">
      <BrandBackdrop wrap={story} />
      <div aria-hidden="true" className="pointer-events-none sticky top-0 -mb-[100svh] h-svh">
        <motion.div style={{ opacity: glow }} className="absolute inset-0 bg-[radial-gradient(70%_45%_at_50%_115%,rgba(59,91,255,0.45),rgba(59,91,255,0.08)_55%,transparent_75%)]" />
      </div>
      {/* Breathing room while the T forms. */}
      <div aria-hidden="true" className="h-[100svh]" />

      <Scene label="The problem" stage={<ChaosStage />}>
        <p className={line}>
          Off-the-shelf tools get a business started. <span className="accent text-fg/50">Then it outgrows them.</span>
        </p>
        <p className="lede mx-auto mt-8 max-w-xl text-fg/70">Data in five places. Work done twice. Reports nobody trusts.</p>
      </Scene>

      <Scene label="One system">
        <p className="mx-auto max-w-4xl text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.04em] text-balance">
          We replace it with one system, designed around how you <span className="accent signal-text">actually work.</span>
        </p>
        <SystemDiagram />
      </Scene>

      <Services />
      <ProcessStack />
      <Ownership />
      <Faq />
      <Credits />
      </div>
    </div>
  );
}
