import Link from "next/link";
import OpenChatButton from "../OpenChatButton";
import SplitHeading from "../SplitHeading";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-gradient-to-b from-rsbmist via-white to-white py-14 sm:py-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="eyebrow">US Airbnb &amp; Vrbo Setup Planner</span>
          <SplitHeading
            text="Know What to Buy—and Exactly How Much to Invest—Before Your First Guest Arrives"
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-rsbink sm:text-5xl"
          />
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Plan your short-term rental launch with a room-by-room USD budget, bed-by-bed linen rotation math, and side-by-side Amazon gear comparisons built for durability and 5-star turnovers.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/#calculator" className="btn btn-primary shine text-sm sm:text-base">
              Calculate My Setup Budget →
            </Link>
            <OpenChatButton
              prompt="How much should I budget to furnish a 2-bedroom vacation rental in the US?"
              label="Ask AI Setup Advisor"
              className="btn btn-ghost text-sm sm:text-base"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-6 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)]">
            <div>
              <strong className="block font-display text-lg font-extrabold text-rsbink">10 Rooms</strong>
              Bedroom to Patio Checklists
            </div>
            <div>
              <strong className="block font-display text-lg font-extrabold text-rsbink">3x Linens</strong>
              Turnover Rotation Math
            </div>
            <div>
              <strong className="block font-display text-lg font-extrabold text-rsbink">USD Costs</strong>
              Real-Time Owned Deductions
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[var(--line)] bg-white p-6 shadow-xl">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-rsbdeep">
              Typical US Launch Benchmarks
            </p>
            <div className="mt-4 space-y-3">
              {[
                { size: "Studio / 1BR Condo", range: "$4,200 – $6,800", note: "Sleeps 2–4 · 1 Bath" },
                { size: "2BR Vacation Apartment", range: "$7,400 – $11,500", note: "Sleeps 4–6 · 2 Baths" },
                { size: "3BR Single-Family Home", range: "$11,800 – $17,900", note: "Sleeps 6–8 · Patio + Grill" },
                { size: "4BR–5BR Group Retreat", range: "$18,500 – $29,000", note: "Sleeps 10–14 · Commercial Linens" },
              ].map((b) => (
                <div
                  key={b.size}
                  className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-rsbmist/50 px-4 py-3"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-rsbink">{b.size}</p>
                    <p className="text-[11px] text-[var(--muted)]">{b.note}</p>
                  </div>
                  <span className="font-display text-sm font-extrabold text-rsbemerald">
                    {b.range}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
