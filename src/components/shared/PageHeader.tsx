import SplitText from "@/components/reactbits/SplitText";
import { cn } from "@/lib/utils";

/** The top of every page: a very large headline and one plain sentence. */
export function PageHeader({ title, lede, children }: { title: string; lede: string; children?: React.ReactNode }) {
  return (
    <header className="wide pt-28 sm:pt-36">
      <h1 className={cn(title.length > 9 ? "text-[clamp(3.4rem,14.2vw,17rem)]" : "text-[clamp(4.4rem,20vw,24rem)]", "leading-[0.88] font-bold tracking-[-0.045em] text-balance")}>
        <SplitText text={title} tag="span" splitType="words" effect="rise" trigger="load" mask textAlign="left" />
      </h1>
      <p className="say mt-6 max-w-[30ch] sm:mt-10">{lede}</p>
      {children}
    </header>
  );
}
