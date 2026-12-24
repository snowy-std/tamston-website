import SplitText from "@/components/reactbits/SplitText";

/* Inner-page header: React Bits SplitText on a quiet blue glow. */
export function PageHeader({ title, accent, lede }: { title: string; accent?: string; lede: string }) {
  return (
    <section className="relative isolate overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(50%_60%_at_20%_0%,rgba(59,91,255,0.16),transparent_70%)]" />
      <div className="wrap">
        <h1 className="title-xl max-w-[16ch]">
          <SplitText text={title} tag="span" splitType="words" effect="rise" trigger="load" mask delay={45} textAlign="left" />
          {accent && <> <span className="accent signal-text">{accent}</span></>}
        </h1>
        <p className="lede mt-8 max-w-[52ch]">{lede}</p>
      </div>
    </section>
  );
}
