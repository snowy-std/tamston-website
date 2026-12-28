import { StepReel } from "@/components/work/Features";
import type { Feature } from "@/content/features";

/** One step of a case study: words on the left, a moving picture on the right. */
export function StepRow({ n, title, body, reel, color }: { n: number; title: string; body: string; reel: Feature; color: string }) {
  return (
    <li className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-2">
      <div className="flex flex-col justify-between gap-6 lg:rounded-lg lg:bg-[#f7f7f4] lg:p-8">
        <span aria-hidden="true" className="text-6xl leading-none font-bold tracking-[-0.06em] sm:text-8xl">{n}</span>
        <div>
          <h2 className="text-3xl leading-[1.05] font-semibold tracking-[-0.045em] sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-[32ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{body}</p>
        </div>
      </div>
      <div className="order-first min-w-0 lg:order-none"><StepReel item={reel} color={color} /></div>
    </li>
  );
}
