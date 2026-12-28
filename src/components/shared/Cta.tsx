import { Button } from "./Button";
import { SITE } from "@/content/site";

export function Cta({ title = "Still using that spreadsheet?", body = "Give us thirty minutes, free. Tell us what slows you down and we’ll tell you what we’d do about it." }: { title?: string; body?: string }) {
  return (
    <section className="wide pb-24 sm:pb-32" aria-labelledby="cta-title">
      <div className="flex flex-col justify-between gap-16 rounded-lg bg-signal p-6 text-white sm:min-h-[520px] sm:p-10">
        <h2 id="cta-title" className="title max-w-[14ch]">{title}</h2>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-[34ch] text-xl leading-snug font-semibold tracking-[-0.03em] sm:text-2xl">{body}</p>
          <div className="flex flex-wrap gap-2">
            <Button href="/contact" className="bg-white text-ink hover:bg-white/85">Book a free call</Button>
            <Button href={`mailto:${SITE.email}`} variant="line" className="ring-white/50">{SITE.email}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
