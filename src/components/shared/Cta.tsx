import { Button } from "./Button";
import { SITE } from "@/content/site";

export function Cta({ title = "Have a system worth", accent = "building?", body = "Tell us what isn’t working. Every project starts with a fixed-price discovery that you keep, whether or not we build." }: { title?: string; accent?: string; body?: string }) {
  return (
    <section className="wrap py-24 sm:py-32" aria-labelledby="cta-title">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-panel px-6 py-20 text-center ring-1 ring-line sm:px-16 sm:py-28">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-full bg-[radial-gradient(60%_70%_at_50%_120%,rgba(59,91,255,0.35),transparent_70%)]" />
        <h2 id="cta-title" className="title-lg mx-auto max-w-[16ch]">
          {title} <span className="accent signal-text">{accent}</span>
        </h2>
        <p className="lede mx-auto mt-6 max-w-[46ch]">{body}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact">Start a project</Button>
          <Button href={`mailto:${SITE.email}`} variant="dark">{SITE.email}</Button>
        </div>
      </div>
    </section>
  );
}
