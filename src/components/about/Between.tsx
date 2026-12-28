/** Who we build for, in three lines. */
export function Between() {
  return (
    <section aria-label="Who we build for" className="wide py-28 sm:py-44">
      <p className="text-[clamp(2.4rem,7.4vw,9rem)] leading-[0.94] font-bold tracking-[-0.06em] text-balance">
        <span className="reveal block">Too big for spreadsheets.</span>
        <span className="reveal block">Too small for big agencies.</span>
        <span className="reveal block text-signal">That’s who we’re for.</span>
      </p>
      <p className="say mt-10 max-w-[34ch] sm:mt-14">Your business grew up. Your tools didn’t. We’ve built our whole company around that one problem.</p>
    </section>
  );
}
