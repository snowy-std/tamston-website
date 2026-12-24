"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { Terminal, AnimatedSpan, TypingAnimation } from "@/components/ui/terminal";
import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack";
import { Mark } from "@/components/brand/Logo";
import { PROCESS, SERVICES } from "@/content/site";

// Full-colour brand logos (gilbarbara/logos, CC0) served from /public/logos.
const INNER = ["stripe", "shopify", "salesforce", "hubspot", "slack-icon"];
const OUTER = ["xero", "notion-icon", "airtable", "google-gmail", "trello", "whatsapp-icon", "mailchimp-freddie"];
const logo = (n: string) => `/logos/${n}.svg`;

/* Chapter: the problem. A business's tools in loose, separate orbits (Magic UI OrbitingCircles). */
export function ChaosStage() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="relative flex size-[min(100vw,1040px)] items-center justify-center">
        <OrbitingCircles radius={270} iconSize={56} duration={44}>
          {INNER.map((n) => (
            <span key={n} className="flex size-full items-center justify-center rounded-full bg-night p-3 ring-1 ring-white/10"><img src={logo(n)} alt="" className="size-full object-contain" /></span>
          ))}
        </OrbitingCircles>
        <OrbitingCircles radius={460} iconSize={50} duration={70} reverse>
          {OUTER.map((n) => (
            <span key={n} className="flex size-full items-center justify-center rounded-full bg-night p-3 ring-1 ring-white/10"><img src={logo(n)} alt="" className="size-full object-contain opacity-80" /></span>
          ))}
        </OrbitingCircles>
      </div>
    </div>
  );
}

function Node({ ref, children, hub = false, bright = false }: { ref: React.Ref<HTMLDivElement>; children: React.ReactNode; hub?: boolean; bright?: boolean }) {
  return (
    <div
      ref={ref}
      className={
        hub
          ? "relative z-10 grid size-24 place-items-center rounded-3xl bg-panel shadow-[0_0_80px_-10px_rgba(59,91,255,0.7)] ring-1 ring-signal/60"
          : bright
            ? "relative z-10 grid size-16 place-items-center rounded-2xl bg-panel ring-2 ring-signal"
            : "relative z-10 grid size-14 place-items-center rounded-2xl bg-panel ring-1 ring-line-strong"
      }
    >
      {children}
    </div>
  );
}

/* Chapter: one system. The same tools, now wired into one place (Magic UI AnimatedBeam). */
export function SystemDiagram() {
  const box = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const team = useRef<HTMLDivElement>(null);
  const r0 = useRef<HTMLDivElement>(null);
  const r1 = useRef<HTMLDivElement>(null);
  const r2 = useRef<HTMLDivElement>(null);
  const r3 = useRef<HTMLDivElement>(null);
  const r4 = useRef<HTMLDivElement>(null);
  const refs = [r0, r1, r2, r3, r4];

  return (
    <div ref={box} aria-hidden="true" className="relative mx-auto mt-14 flex w-full max-w-3xl items-center justify-between sm:mt-[18svh]">
      <div className="relative flex flex-col gap-3">
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 text-xs whitespace-nowrap text-fg/60">Your tools today</span>
        {INNER.map((n, i) => (
          <Node key={n} ref={refs[i]}>
            <img src={logo(n)} alt="" className="size-8 object-contain" />
          </Node>
        ))}
      </div>
      <div className="relative">
        <Node ref={hub} hub>
          <Mark className="h-10 w-auto" />
        </Node>
        <span className="pointer-events-none absolute top-full left-1/2 mt-3 -translate-x-1/2 text-xs whitespace-nowrap text-fg/60">One system, built by Tamston</span>
      </div>
      <div className="relative">
        <Node ref={team} bright>
          <Users className="size-6 text-white" />
        </Node>
        <span className="pointer-events-none absolute top-full left-1/2 mt-3 -translate-x-1/2 text-xs font-medium whitespace-nowrap text-fg">Your team &amp; customers</span>
      </div>
      {refs.map((r, i) => (
        <AnimatedBeam key={i} containerRef={box} fromRef={r} toRef={hub} curvature={(2 - i) * 24} duration={3.5} delay={i * 0.3} pathColor="#ffffff" pathOpacity={0.08} gradientStartColor="#3b5bff" gradientStopColor="#9db0ff" />
      ))}
      <AnimatedBeam containerRef={box} fromRef={hub} toRef={team} duration={3.5} pathColor="#9db0ff" pathOpacity={0.35} gradientStartColor="#9db0ff" gradientStopColor="#3b5bff" />
    </div>
  );
}

/* Chapter: what we build. Hover focuses one row: others dim, name slides, tags appear, a line draws under it. */
export function Services() {
  return (
    <section aria-labelledby="build-title" className="wrap relative pt-12 pb-28 sm:pt-8 sm:pb-36">
      <div className="mb-12 flex items-end justify-between gap-8">
        <h2 id="build-title" className="title-lg">What we build</h2>
        <p className="hidden max-w-xs text-dim sm:block">Six kinds of software, usually combined into one system.</p>
      </div>
      <ul className="group/list border-t border-line">
        {SERVICES.map((s) => (
          <li key={s.id} className="transition-opacity duration-500 group-hover/list:opacity-35 hover:!opacity-100">
            <Link href={`/services#${s.id}`} className="group/row relative flex items-center justify-between gap-6 border-b border-line py-7 sm:py-9">
              <span className="text-[clamp(1.75rem,3.6vw,3.25rem)] leading-none font-medium tracking-[-0.045em] transition-transform duration-500 ease-out group-hover/row:translate-x-4 sm:group-hover/row:translate-x-8">
                {s.name}
              </span>
              <span className="flex items-center gap-6">
                <span className="hidden text-right text-sm leading-relaxed text-fg/70 opacity-0 transition-all duration-500 group-hover/row:translate-x-0 group-hover/row:opacity-100 md:block md:translate-x-4">
                  {s.tags.map((t) => <span key={t} className="block">{t}</span>)}
                </span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full ring-1 ring-white/20 transition-all duration-500 group-hover/row:bg-signal group-hover/row:ring-signal">
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover/row:rotate-45" />
                </span>
              </span>
              <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-signal to-signal-2 transition-transform duration-700 ease-out group-hover/row:scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Each stage a step deeper into the brand blue; no effects, the colour carries the progression.
const TONES = ["#15171b", "#1a1e27", "#1d2436", "#22306a", "#3b5bff"];

/* Chapter: process. Stages stack like cards as you scroll (React Bits ScrollStack). */
export function ProcessStack() {
  return (
    <section aria-labelledby="process-title" className="relative pt-28 sm:pt-36">
      <div className="wrap">
        <h2 id="process-title" className="title-lg max-w-[16ch]">
          Discover. Design. Build. Launch. <span className="accent signal-text">Run.</span>
        </h2>
        <p className="lede mt-6 max-w-lg">Every stage ends with something you can hold, and you decide whether to continue.</p>
      </div>
      <div className="mx-auto mt-16 max-w-5xl sm:mt-24">
        <ScrollStack useWindowScroll smoothScroll={false} itemDistance={90} itemStackDistance={26} stackPosition="22%" baseScale={0.86}>
          {PROCESS.map((p, i) => (
            <ScrollStackItem key={p.title} itemClassName="!h-auto !p-0 !rounded-[20px]" style={{ background: TONES[i], color: i === 4 ? "#ffffff" : "#eeeff1" }}>
              <div className="grid gap-8 p-8 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:gap-12 sm:p-12">
                <div className="flex flex-col justify-between gap-10">
                  <span className="text-[clamp(5rem,11vw,9rem)] leading-[0.8] font-medium tracking-[-0.06em] opacity-90">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-4xl font-medium tracking-[-0.035em] sm:text-5xl">{p.title}</h3>
                </div>
                <div className="flex flex-col justify-between gap-8">
                  <p className="text-xl leading-snug tracking-[-0.01em] opacity-80 sm:text-2xl">{p.body}</p>
                  <dl>
                    <dt className="text-sm opacity-55">You receive</dt>
                    {p.outputs.map((o) => (
                      <dd key={o} className="border-t border-current/15 py-3 text-base">{o}</dd>
                    ))}
                  </dl>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

/* Chapter: ownership. The handover, typed out (Magic UI Terminal). Illustrative commands, not a real client. */
export function Ownership() {
  return (
    <section aria-labelledby="own-title" className="wrap grid items-center gap-14 py-28 sm:py-36 lg:grid-cols-2">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8 }}>
        <h2 id="own-title" className="title-lg">
          Your code. Your accounts. Your data. <span className="accent text-fg/50">From day one.</span>
        </h2>
        <p className="lede mt-6 max-w-md">Repositories, cloud accounts and domains are created in your name. Leave any time and take everything with you.</p>
      </motion.div>
      <Terminal className="max-w-none bg-panel/80 backdrop-blur">
        <TypingAnimation>&gt; tamston handover --to your-company</TypingAnimation>
        <AnimatedSpan className="text-ok">✔ Repository owned by your-company</AnimatedSpan>
        <AnimatedSpan className="text-ok">✔ Cloud account billed to you</AnimatedSpan>
        <AnimatedSpan className="text-ok">✔ Domain and DNS in your name</AnimatedSpan>
        <AnimatedSpan className="text-ok">✔ Runbook and documentation delivered</AnimatedSpan>
        <AnimatedSpan className="text-info">ℹ Nothing is locked to us.</AnimatedSpan>
        <TypingAnimation className="text-dim">Handover complete.</TypingAnimation>
      </Terminal>
    </section>
  );
}
