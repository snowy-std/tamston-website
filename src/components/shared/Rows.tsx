/** Plain rows: a big line on the left, one or two short sentences on the right. */
export function Rows({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-12 border-t border-ink/15 sm:mt-16">
      {items.map(([h, b]) => (
        <li key={h} className="border-b border-ink/15">
          <div className="reveal grid gap-4 py-8 sm:py-10 lg:grid-cols-[2fr_1fr] lg:items-baseline lg:gap-12">
            <h3 className="text-[clamp(2rem,4vw,4.25rem)] leading-none font-bold tracking-[-0.055em] text-balance">{h}</h3>
            <p className="max-w-[36ch] text-xl leading-snug font-medium tracking-[-0.02em] text-pretty text-ink/70">{b}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
