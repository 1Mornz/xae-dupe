import { Reveal } from "./reveal";
import { PricingQuoteCalculator } from "./pricing-quote-calculator";

export function Pricing() {
  return (
    <section className="bg-foam px-8 py-20 lg:px-16 lg:py-28" id="pricing">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Service estimates</div>
        </Reveal>
        <Reveal className="delay-100">
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
            Your rate,
            <br />
            privately estimated.
          </h2>
        </Reveal>
        <Reveal className="delay-200">
          <div className="my-6 h-[3px] w-12 bg-teal" />
        </Reveal>

        <Reveal className="delay-300">
          <PricingQuoteCalculator />
        </Reveal>

        <Reveal>
          <div className="mt-8 flex items-start gap-4 rounded-[18px] border border-teal/12 bg-white px-8 py-6">
            <svg
              className="mt-0.5 shrink-0 text-teal"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-[0.88rem] leading-[1.7] text-boat-muted">
              <strong className="text-boat-text">How it works:</strong> Your maintenance estimate reflects the
              service scope and vessel details you provide without exposing a simple per-foot formula. Moderate
              or heavy condition, spring cleaning, storage prep, special marina access, or storage yard access
              may require a quick quote before we commit. After service, we can send a photo summary and Stripe
              invoice link so payment stays simple.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
