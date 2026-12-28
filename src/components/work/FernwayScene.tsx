"use client";

import { Check } from "lucide-react";
import { STAGE, useScene } from "./useScene";

const FIELDS = [["From", "Manchester", "from"], ["To", "Dubai", "to"], ["Goods", "Light fittings", "goods"], ["Pallets", "2", "count"], ["Weight", "520 kg", "kg"], ["Height of one", "160 cm", "height"]] as const;
const CARRIERS = [["Blue Meridian Line", "31 days", "£666.40", "£766.00", "£99.60", "Cheapest"], ["Falcon Crest Air", "2 days", "£1,797.90", "£2,068.00", "£270.10", "Fastest"], ["Skylark Air Cargo", "4 days", "£1,558.20", "£1,792.00", "£233.80", ""]];
const Mark = ({ k, children }: { k: string; children: React.ReactNode }) => <span data-mark={k} className="rounded-[3px] bg-[#fbe3d6] px-0.5">{children}</span>;

export function FernwayScene({ heading }: { heading: React.ReactNode }) {
  const ref = useScene((tl) => {
    tl.from("[data-mark]:not([data-mark=height])", { backgroundColor: "rgba(251,227,214,0)", stagger: 0.25, duration: 0.3 })
      .from("[data-field]:not([data-field=height])", { opacity: 0, y: 6, stagger: 0.25, duration: 0.3 }, 0.12)
      .from("[data-ask]", { opacity: 0, y: 14, duration: 0.4 }, "+=0.2")
      .from("[data-reply]", { opacity: 0, y: 14, duration: 0.4 }, "+=0.35")
      .from("[data-field=height]", { opacity: 0, y: 6, duration: 0.3 }, "+=0.1")
      .from("[data-prices]", { opacity: 0, y: 24, duration: 0.45 }, "+=0.2")
      .from("[data-carrier]", { opacity: 0, x: 24, stagger: 0.22, duration: 0.4 }, "<0.15")
      .from("[data-refused]", { opacity: 0, duration: 0.3 })
      .to({}, { duration: 0.5 });
  });
  return (
    <div ref={ref}>
      <div className={STAGE}>
        <div className="wide">
          {heading}
          <div className="mt-10 grid gap-5 text-[15px] text-[#10242b] lg:grid-cols-[1fr_1.35fr]">
            <div className="space-y-3">
              <div className="rounded-lg bg-white p-5 ring-1 ring-[#d6dfe0]">
                <p className="text-sm text-[#50646c]">Amy Porter, Bright Lane Lighting</p>
                <p className="mt-3 leading-relaxed">
                  Hi Sara, we need a price to send <Mark k="count">2 pallets</Mark> of <Mark k="goods">light fittings</Mark> from <Mark k="from">Manchester</Mark> to <Mark k="to">Dubai</Mark>. Each pallet is 120 x 100 cm on the floor and weighs <Mark k="kg">260 kg</Mark>. A customer is waiting.
                </p>
              </div>
              <p data-ask className="ml-8 rounded-lg bg-[#0d3b46] p-4 text-white">How high is each one?</p>
              <p data-reply className="rounded-lg bg-white p-4 ring-1 ring-[#d6dfe0]">Hi Sara, each pallet is <Mark k="height">160 cm high</Mark>. Amy</p>
            </div>
            <div className="rounded-lg bg-white p-5 ring-1 ring-[#d6dfe0]">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                {FIELDS.map(([label, value, k]) => (
                  <div key={k}>
                    <dt className="text-xs text-[#50646c]">{label}</dt>
                    <dd className="mt-1 h-9 rounded border border-[#7f9299] bg-[#ecf1f1] px-2.5 leading-[34px]"><span data-field={k} className="block">{value}</span></dd>
                  </div>
                ))}
              </dl>
              <div data-prices className="mt-5 border-t border-[#d6dfe0] pt-4">
                <p className="flex items-center gap-2 font-medium"><Check className="size-4 text-[#17704a]" aria-hidden="true" /> 3 carriers can do this</p>
                <ul className="mt-2 divide-y divide-[#d6dfe0]">
                  {CARRIERS.map(([name, days, cost, price, profit, tag]) => (
                    <li key={name} data-carrier className="grid grid-cols-[1fr_auto] items-center gap-x-4 py-2.5 tabular-nums sm:grid-cols-[1fr_6.5rem_6rem_6rem]">
                      <span className="font-medium">{name} <span className="font-normal text-[#50646c]">{days}</span>{tag && <span className="ml-2 rounded bg-[#ddefe6] px-1.5 py-0.5 text-xs text-[#17704a]">{tag}</span>}</span>
                      <span className="hidden text-right text-[#50646c] sm:block"><span className="sr-only">Our cost </span>{cost}</span>
                      <span className="text-right font-medium"><span className="sr-only">Price </span>{price}</span>
                      <span className="hidden text-right text-[#17704a] sm:block"><span className="sr-only">Profit </span>{profit}</span>
                    </li>
                  ))}
                </ul>
                <p data-refused className="mt-2 text-sm text-[#50646c]">Not offered: Skylark summer prices ended on 28 Aug 2026.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
