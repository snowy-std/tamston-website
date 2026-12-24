"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { SERVICES, SITE } from "@/content/site";

const NEEDS = [...SERVICES.map((s) => s.name), "Not sure yet"];

const blank =
  "min-w-0 border-0 border-b border-white/25 bg-transparent px-1 text-signal-2 placeholder:text-fg/30 focus:border-signal focus:outline-none transition-colors";

/* Fill-in-the-sentence brief. Sends through the visitor's own email app (no backend, nothing stored). */
export function BriefForm() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    if (!v("name") || !v("email") || !v("idea")) return setError("Add your name, your email and a line about the idea.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) return setError("That email address doesn’t look right.");
    setError("");
    const body = `Name: ${v("name")}\nCompany: ${v("company") || "-"}\nEmail: ${v("email")}\nNeeds: ${needs.join(", ") || "-"}\n\nThe idea:\n${v("idea")}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`New project from ${v("name")}`)}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    await navigator.clipboard.writeText(SITE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <form onSubmit={submit} noValidate aria-label="Project inquiry" className="text-left text-[clamp(1.35rem,2.3vw,1.95rem)] leading-[1.9] tracking-[-0.025em]">
      <p>
        Hi <span className="text-signal-2">Tamston</span>, I’m{" "}
        <label><span className="sr-only">Your name</span><input name="name" required autoComplete="name" placeholder="your name" className={`${blank} w-[6.5em]`} /></label>{" "}
        from{" "}
        <label><span className="sr-only">Company (optional)</span><input name="company" autoComplete="organization" placeholder="your company" className={`${blank} w-[7em]`} /></label>.
      </p>

      <fieldset className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
        <legend className="float-left mr-3">I need help with</legend>
        {NEEDS.map((n) => {
          const on = needs.includes(n);
          return (
            <label key={n} className={`cursor-pointer rounded-full px-4 py-1.5 text-base leading-normal tracking-normal ring-1 transition-colors has-[:focus-visible]:ring-signal ${on ? "bg-signal text-white ring-signal" : "text-fg/75 ring-white/20 hover:ring-white/50"}`}>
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
        Here’s the idea:
        <textarea name="idea" required rows={2} placeholder="what isn’t working, who it’s for, and by when" className={`${blank} mt-1 block w-full resize-none leading-snug`} />
      </label>

      {error && <p role="alert" className="mt-4 text-base tracking-normal text-red-400">{error}</p>}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-base leading-normal tracking-normal">
        <div className="flex items-center gap-4">
          <button type="submit" className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 font-medium text-night transition-transform hover:scale-[1.03]">
            Send it <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <span className="font-mono text-xs uppercase tracking-widest text-dim">Opens your email app</span>
        </div>
        <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-sm text-fg/80 ring-1 ring-white/15 transition-colors hover:ring-white/40">
          {copied ? <Check className="size-4 text-signal-2" /> : <Copy className="size-4" />}
          {copied ? "Copied" : SITE.email}
        </button>
      </div>
    </form>
  );
}
