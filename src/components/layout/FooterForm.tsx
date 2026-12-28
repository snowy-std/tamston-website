"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/content/site";

/** One line, carried over to the form on the Contact page. */
export function FooterForm() {
  const router = useRouter();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const need = String(new FormData(e.currentTarget).get("need") ?? "").trim();
        try { sessionStorage.setItem("idea", need); } catch { /* private mode: the form just starts empty */ }
        dispatchEvent(new Event("idea"));
        router.push("/contact#brief");
      }}
    >
      <label htmlFor="footer-need" className="block text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]">What slows your team down?</label>
      <div className="mt-6 flex rounded-md bg-[#e8e8e8] text-ink focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-white">
        <input id="footer-need" name="need" required maxLength={300} placeholder="Tell us in one line" className="min-w-0 flex-1 bg-transparent px-5 py-5 text-lg font-medium text-ink placeholder:text-ink/65 focus:outline-none" />
        <button type="submit" aria-label="Continue to the contact form" className="grid w-16 shrink-0 place-items-center transition-transform hover:translate-x-1"><ArrowRight className="size-6" /></button>
      </div>
      <p className="mt-3 text-sm font-medium text-white/75">Or write to <a href={`mailto:${SITE.email}`} className="text-white underline underline-offset-3">{SITE.email}</a>.</p>
    </form>
  );
}
