"use client";

import { useEffect, useRef, useState } from "react";
import { sendBrief } from "@/app/actions";
import { ArrowRight, Check, Copy } from "lucide-react";
import { SERVICES, SITE } from "@/content/site";

const NEEDS = [...SERVICES.map((s) => s.name), "Not sure yet"];

const blank =
  "min-w-0 border-0 border-b border-current/35 bg-transparent px-1 font-semibold placeholder:font-medium placeholder:text-current/80 focus:border-current focus:outline-none transition-colors";

/* Fill-in-the-sentence brief, made for a coloured block. If no mail service is set up it opens the visitor's own email app. */
export function BriefForm() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mail">("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const idea = useRef<HTMLTextAreaElement>(null), thanks = useRef<HTMLDivElement>(null);

  // The footer's one-line question lands here.
  useEffect(() => {
    const take = () => {
      try {
        const text = sessionStorage.getItem("idea");
        if (text && idea.current) { idea.current.value = text; sessionStorage.removeItem("idea"); }
      } catch { /* private mode */ }
    };
    take();
    addEventListener("idea", take);
    return () => removeEventListener("idea", take);
  }, []);
  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget, d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const fail = (field: string, text: string) => { setError(text); form.querySelector<HTMLElement>(`[name=${field}]`)?.focus(); };
    if (!v("name")) return fail("name", "What should we call you?");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) return fail("email", v("email") ? "That email address doesn’t look right." : "We need an email address to write back to.");
    if (!v("idea")) return fail("idea", "Give us one line about what isn’t working.");
    setError("");
    setState("sending");
    const result = await sendBrief({ name: v("name"), company: v("company"), email: v("email"), needs, idea: v("idea"), website: v("website") }).catch(() => "failed" as const);
    if (result === "sent") return setState("sent");
    if (result === "off") {
      const body = `Name: ${v("name")}\nCompany: ${v("company") || "-"}\nEmail: ${v("email")}\nNeeds: ${needs.join(", ") || "-"}\n\nWhat isn’t working:\n${v("idea")}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project from ${v("name")}`)}&body=${encodeURIComponent(body)}`;
      return setState("mail");
    }
    setState("idle");
    setError(`That didn’t go through. Your words are still here: try again, or write to ${SITE.email}.`);
  }

  async function copy() {
    // Browsers block copying on plain http; opening an email is the next best thing.
    try { await navigator.clipboard.writeText(SITE.email); } catch { window.location.href = `mailto:${SITE.email}`; return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  if (state === "sent") return (
    <div ref={thanks} tabIndex={-1} role="status" className="outline-none">
      <p className="title">Got it.</p>
      <p className="say mt-6 max-w-[28ch]">We’ll read it and write back with a question or two, and a time for the call.</p>
    </div>
  );

  return (
    <form id="brief" onSubmit={submit} noValidate aria-label="Project inquiry" className="scroll-mt-32 text-left text-[clamp(1.4rem,2.5vw,2.4rem)] leading-[1.9] font-medium tracking-[-0.035em]">
      <p>
        Hi Tamston, I’m{" "}
        <label><span className="sr-only">Your name</span><input name="name" required autoComplete="name" placeholder="your name" className={`${blank} w-[6.5em]`} /></label>{" "}
        from{" "}
        <label><span className="sr-only">Company (optional)</span><input name="company" autoComplete="organization" placeholder="your company" className={`${blank} w-[7em]`} /></label>.
      </p>

      <fieldset className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <legend className="float-left mr-3">I need help with</legend>
        {NEEDS.map((n) => {
          const on = needs.includes(n);
          return (
            <label key={n} className={`cursor-pointer rounded-full px-4 py-1.5 text-base leading-normal tracking-normal font-semibold ring-1 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${on ? "bg-white text-ink ring-ink" : "ring-current/30 hover:ring-current"}`}>
              <input type="checkbox" className="sr-only" checked={on} onChange={() => setNeeds(on ? needs.filter((x) => x !== n) : [...needs, n])} />
              {n}
            </label>
          );
        })}
      </fieldset>

      <p className="mt-2">
        Reach me at{" "}
        <label><span className="sr-only">Email</span><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={`${blank} w-[10em]`} /></label>.
      </p>

      <label className="mt-2 block">
        Here’s what isn’t working:
        <textarea ref={idea} name="idea" required rows={2} maxLength={5000} placeholder="a few plain sentences are enough" className={`${blank} mt-1 block w-full resize-none leading-snug`} />
      </label>

      {/* Hidden from people; robots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {error && <p role="alert" className="mt-4 text-base tracking-normal font-semibold">{error}</p>}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-base leading-normal tracking-normal">
        <div className="flex items-center gap-4">
          <button type="submit" disabled={state === "sending"} className="disabled:opacity-60 group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold tracking-[-0.02em] text-ink transition-colors hover:bg-white/85">
            {state === "sending" ? "Sending…" : "Send it"} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          {state === "mail" && <span role="status" className="text-sm font-medium opacity-90">Your email app has the message. Press send there.</span>}
        </div>
        <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full h-12 px-5 font-semibold tracking-[-0.02em] ring-1 ring-current/30 transition-colors hover:ring-current">
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : SITE.email}
        </button>
      </div>
    </form>
  );
}
