"use client";

import { useEffect, useState } from "react";

const PLACES = [["Pakistan", "Asia/Karachi", "That’s us."], ["London", "Europe/London", "We call in your morning."], ["New York", "America/New_York", "We call in your evening."]];

/** The time right now where we are and where you are. It appears once the page is running in the visitor's browser. */
export function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date()), first = setTimeout(tick), t = setInterval(tick, 10_000);
    return () => { clearTimeout(first); clearInterval(t); };
  }, []);
  return (
    <ul className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-3">
      {PLACES.map(([place, timeZone, note]) => (
        <li key={place} className="border-t-2 border-ink pt-4">
          <h3 className="text-lg font-semibold tracking-[-0.02em]">{place}</h3>
          <p className="mt-2 text-[clamp(3rem,6.4vw,7.5rem)] leading-none font-bold tracking-[-0.065em] tabular-nums">{now?.toLocaleTimeString("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" }) ?? "\u00a0"}</p>
          <p className="mt-3 text-lg font-medium tracking-[-0.02em] text-ink/70">{note}</p>
        </li>
      ))}
    </ul>
  );
}
