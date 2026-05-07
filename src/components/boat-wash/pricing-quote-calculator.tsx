"use client";

import Link from "next/link";
import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import {
  estimatePrompt,
  priceAfterScheduleDiscount,
  type BoatCondition,
  type BoatType,
  type ScheduleFrequency,
  type ServiceType,
} from "@/lib/boat-wash-pricing";

const serviceLabels: Record<ServiceType, string> = {
  exterior: "Exterior detail",
  interior: "Interior detail",
  combo: "Full detail (interior + exterior)",
  spring_cleaning: "Initial reset detail",
  storage_prep: "Protection / storage prep",
};

const boatTypeOptions = [
  { value: "", label: "Select an option" },
  { value: "pontoon", label: "Boat / marine" },
  { value: "ski", label: "Car / coupe / sedan" },
  { value: "wakeboard", label: "Truck / SUV / specialty vehicle" },
  { value: "fishing", label: "Aircraft / aviation" },
  { value: "other", label: "Other" },
] as const;

const conditionOptions = [
  { value: "", label: "Select an option" },
  { value: "good", label: "Good - light maintenance cleanup" },
  { value: "moderate", label: "Moderate - visible buildup or staining" },
  { value: "heavy", label: "Heavy - correction, odor, oxidation, or neglect" },
] as const;

const flooringOptions = [
  { value: "", label: "Select an option" },
  { value: "carpet", label: "Carpet / fabric" },
  { value: "snap_in_carpet", label: "Leather / premium upholstery" },
  { value: "vinyl", label: "Vinyl / plastics" },
  { value: "teak", label: "Wood / brightwork / specialty trim" },
  { value: "other", label: "Other" },
] as const;

const locationOptions = [
  { value: "", label: "Select an option" },
  { value: "in_water", label: "Dock / slip" },
  { value: "lift", label: "Hangar / facility" },
  { value: "trailer", label: "Driveway / garage" },
  { value: "marina", label: "Marina / ramp" },
  { value: "storage_yard", label: "Storage yard / fleet lot" },
] as const;

const coverageOptions = [
  { value: "", label: "Select an option" },
  { value: "covered", label: "Indoor / covered" },
  { value: "canopy", label: "Partial cover / shade" },
  { value: "exposed", label: "Exposed outdoors" },
] as const;

const scheduleOptions: {
  id: ScheduleFrequency;
  title: string;
  hint: string;
  popular?: boolean;
}[] = [
  { id: "monthly", title: "Monthly", hint: "Steady upkeep" },
  { id: "bi_weekly", title: "Bi-weekly", hint: "Balanced care", popular: true },
  { id: "weekly", title: "Weekly", hint: "High-use assets" },
  { id: "one_time", title: "One-time", hint: "Single visit" },
];

const preferredDayOptions = [
  { value: "", label: "No preference" },
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
] as const;

const labelClass =
  "mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.12em] text-navy/55 sm:text-[0.68rem] sm:tracking-[0.18em]";

const fieldSurface =
  "w-full rounded-[11px] border border-navy/[0.09] bg-white bg-linear-to-b from-white to-[#faf7f4] py-[0.7rem] pl-4 pr-4 text-[0.92rem] font-medium tracking-[0.01em] text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(23,17,15,0.04)] outline-none transition-[border-color,box-shadow,background] duration-200 placeholder:text-boat-muted/55 placeholder:font-normal focus:border-teal/35 focus:bg-white focus:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_0_0_3px_rgba(255,121,54,0.12)]";

const selectClass =
  `${fieldSurface} cursor-pointer appearance-none pr-12 ` +
  "hover:border-navy/[0.14] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(23,17,15,0.05)]";

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function PremiumSelect({
  id,
  value,
  onChange,
  children,
  required,
}: {
  id: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="group relative">
      <select
        id={id}
        value={value}
        required={required}
        onChange={onChange}
        className={selectClass}
      >
        {children}
      </select>
      <span
        className="pointer-events-none absolute right-px top-px flex h-[calc(100%-2px)] w-11 items-center justify-center rounded-r-[10px] border-l border-navy/[0.06] bg-linear-to-b from-[#faf9f7] to-[#f3eeea] text-navy/40 transition-colors group-hover:text-navy/55 group-focus-within:border-teal/20 group-focus-within:text-teal"
        aria-hidden
      >
        <ChevronDownIcon className="size-[18px]" />
      </span>
    </div>
  );
}

export function PricingQuoteCalculator() {
  const [serviceType, setServiceType] = useState<ServiceType | "">("");
  const [boatLength, setBoatLength] = useState("");
  const [boatType, setBoatType] = useState<BoatType>("");
  const [boatDescription, setBoatDescription] = useState("");
  const [stateRegistration, setStateRegistration] = useState("");
  const [generalCondition, setGeneralCondition] = useState<BoatCondition>("");
  const [flooringType, setFlooringType] = useState("");
  const [locationType, setLocationType] = useState("");
  const [coverageType, setCoverageType] = useState("");
  const [preferredDay, setPreferredDay] = useState("");
  const [accessInstructions, setAccessInstructions] = useState("");
  const [schedule, setSchedule] = useState<ScheduleFrequency>("bi_weekly");

  const result = useMemo(
    () => estimatePrompt(serviceType, boatLength, boatType, generalCondition),
    [serviceType, boatLength, boatType, generalCondition]
  );

  const displayPrice =
    result.status === "ready"
      ? priceAfterScheduleDiscount(result.estimate.estimated_price, schedule)
      : null;

  return (
    <div
      id="quote-calculator"
      className="rounded-[16px] border border-navy/[0.07] bg-white p-5 shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08),0_12px_24px_-8px_rgba(23,17,15,0.04)] sm:rounded-[20px] sm:p-8 lg:p-11"
    >
      <div className="flex flex-col gap-3 border-b border-navy/[0.06] pb-6 sm:pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-teal">Private estimate</p>
          <h3 className="mt-2.5 font-boat-head text-[clamp(1.65rem,3.5vw,2.25rem)] uppercase leading-[1.05] tracking-[0.04em] text-navy">
            Service quote
          </h3>
        </div>
        <p className="max-w-[26rem] text-[0.88rem] leading-[1.65] text-boat-muted">
          A tailored maintenance figure based on your asset and selections. Aircraft, heavy correction, coatings,
          and specialty access are reviewed before we quote.
        </p>
      </div>

      <div className="mt-7 grid gap-7 sm:mt-9 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:gap-14">
        <div className="space-y-6 sm:space-y-7">
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div>
              <label htmlFor="quote-service" className={labelClass}>
                Service type <span className="text-teal">*</span>
              </label>
              <PremiumSelect
                id="quote-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as ServiceType | "")}
              >
                <option value="">Choose a service level…</option>
                {(Object.keys(serviceLabels) as ServiceType[]).map((key) => (
                  <option key={key} value={key}>
                    {serviceLabels[key]}
                  </option>
                ))}
              </PremiumSelect>
            </div>
            <div>
              <label htmlFor="quote-length" className={labelClass}>
                Approx. length (ft) <span className="text-teal">*</span>
              </label>
              <input
                id="quote-length"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="e.g. 24"
                value={boatLength}
                onChange={(e) => setBoatLength(e.target.value)}
                className={fieldSurface}
              />
            </div>
          </div>

          <details className="group overflow-hidden rounded-[14px] border border-navy/[0.08] bg-linear-to-b from-[#fcfaf8] to-[#f7f2ed] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
            <summary className="cursor-pointer list-none px-4 py-4 text-[0.84rem] font-semibold tracking-[0.02em] text-navy transition-colors hover:text-navy sm:px-5 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                <span>Additional details for your visit</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-navy/[0.08] bg-white/80 text-navy/40 transition-transform duration-200 group-open:rotate-180">
                  <ChevronDownIcon className="size-4" />
                </span>
              </span>
            </summary>
            <div className="space-y-5 border-t border-navy/[0.06] px-4 pb-5 pt-5 sm:space-y-6 sm:px-5 sm:pt-6">
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="quote-boat-type" className={labelClass}>
                    Asset type
                  </label>
                  <PremiumSelect
                    id="quote-boat-type"
                    value={boatType}
                    onChange={(e) => setBoatType(e.target.value as BoatType)}
                  >
                    {boatTypeOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
                <div>
                  <label htmlFor="quote-registration" className={labelClass}>
                    ID / registration
                  </label>
                  <input
                    id="quote-registration"
                    type="text"
                    value={stateRegistration}
                    onChange={(e) => setStateRegistration(e.target.value)}
                    className={fieldSurface}
                    placeholder="Plate, tail number, registration (optional)"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="quote-description" className={labelClass}>
                  Description
                </label>
                <textarea
                  id="quote-description"
                  rows={2}
                  value={boatDescription}
                  onChange={(e) => setBoatDescription(e.target.value)}
                  className={`${fieldSurface} resize-y min-h-[80px] py-3 leading-relaxed`}
                  placeholder="Make, model, color, finish concerns, notable features..."
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="quote-condition" className={labelClass}>
                    Condition
                  </label>
                  <PremiumSelect
                    id="quote-condition"
                    value={generalCondition}
                    onChange={(e) => setGeneralCondition(e.target.value as BoatCondition)}
                  >
                    {conditionOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
                <div>
                  <label htmlFor="quote-flooring" className={labelClass}>
                    Primary interior material
                  </label>
                  <PremiumSelect
                    id="quote-flooring"
                    value={flooringType}
                    onChange={(e) => setFlooringType(e.target.value)}
                  >
                    {flooringOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="quote-location" className={labelClass}>
                    Location / access
                  </label>
                  <PremiumSelect
                    id="quote-location"
                    value={locationType}
                    onChange={(e) => setLocationType(e.target.value)}
                  >
                    {locationOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
                <div>
                  <label htmlFor="quote-day" className={labelClass}>
                    Preferred day
                  </label>
                  <PremiumSelect
                    id="quote-day"
                    value={preferredDay}
                    onChange={(e) => setPreferredDay(e.target.value)}
                  >
                    {preferredDayOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <label htmlFor="quote-coverage" className={labelClass}>
                    Work environment
                  </label>
                  <PremiumSelect
                    id="quote-coverage"
                    value={coverageType}
                    onChange={(e) => setCoverageType(e.target.value)}
                  >
                    {coverageOptions.map((o) => (
                      <option key={o.value || "empty"} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </PremiumSelect>
                </div>
                <div>
                  <label htmlFor="quote-access" className={labelClass}>
                    Access notes
                  </label>
                  <textarea
                    id="quote-access"
                    rows={2}
                    value={accessInstructions}
                    onChange={(e) => setAccessInstructions(e.target.value)}
                    className={`${fieldSurface} resize-y min-h-[80px] py-3 leading-relaxed`}
                    placeholder="Gate codes, hangar, slip, garage, fleet lot, or facility rules..."
                  />
                </div>
              </div>
            </div>
          </details>
        </div>

        <aside className="flex flex-col justify-between rounded-[14px] bg-navy p-5 text-white ring-1 ring-white/10 sm:rounded-[16px] sm:p-7 lg:min-h-[300px]">
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-white/40">Your estimate</p>

            {result.status === "prompt" ? (
              <>
                <p
                  className="mt-4 flex items-baseline gap-0 font-boat-head text-[clamp(2.75rem,6vw,3.5rem)] font-normal tracking-[0.02em] text-white/30"
                  aria-hidden
                >
                  <span>?</span>
                  <span className="text-[1.75rem] font-normal text-white/25">$</span>
                </p>
                <p className="mt-4 text-[0.95rem] leading-[1.65] text-white/65">{result.message}</p>
              </>
            ) : result.status === "review" ? (
              <>
                <p className="mt-4 font-boat-head text-[clamp(2.2rem,5vw,3rem)] font-normal uppercase leading-none tracking-[0.03em] text-white">
                  {result.title}
                </p>
                <p className="mt-4 text-[0.9rem] leading-[1.65] text-white/65">{result.message}</p>
              </>
            ) : (
              <>
                <p className="mt-4 flex items-baseline gap-1.5 font-boat-head text-[clamp(2.75rem,6vw,3.5rem)] font-normal tracking-[0.02em]">
                  <span className="text-[1.75rem] font-normal text-white/45">$</span>
                  {displayPrice}
                </p>
                <p className="mt-4 text-[0.8rem] leading-relaxed text-white/50">
                  Maintenance estimate per visit. If the first visit needs correction, coating prep, or a deeper
                  reset, we will quote that separately and then move you to the lower upkeep rate.
                </p>
                {result.estimate.minimum_applied ? (
                  <p className="mt-3 border-l-2 border-teal/70 pl-3 text-[0.78rem] leading-snug text-teal/95">
                    This figure reflects our minimum engagement for the scope requested.
                  </p>
                ) : null}
              </>
            )}

            <div className="mt-8" role="radiogroup" aria-label="Visit frequency">
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/35">Visit cadence</p>
              <div className="mt-3 grid grid-cols-2 gap-2 min-[520px]:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {scheduleOptions.map((opt) => {
                  const selected = schedule === opt.id;
                  return (
                    <div key={opt.id} className="relative flex min-w-0 flex-col items-stretch">
                      {opt.popular ? (
                        <span className="pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal px-2 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.12em] text-white shadow-sm">
                          Most popular
                        </span>
                      ) : null}
                      <button
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSchedule(opt.id)}
                        className={`flex min-h-[4.25rem] flex-col items-center justify-center rounded-[11px] border px-1.5 py-2.5 text-center transition-[background,border-color,box-shadow] sm:min-h-[4.5rem] ${
                          selected
                            ? "border-teal/80 bg-white/[0.12] shadow-[0_0_0_1px_rgba(255,121,54,0.35)]"
                            : "border-white/[0.1] bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.07]"
                        }`}
                      >
                        <span className="text-[0.72rem] font-semibold leading-tight tracking-wide text-white">
                          {opt.title}
                        </span>
                        <span className="mt-1 text-[0.58rem] font-medium leading-tight text-white/45">
                          {opt.hint}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-8 w-full shrink-0">
            <Link
              href="/account?mode=signup"
              className="block w-full rounded-full bg-teal px-4 py-3.5 text-center text-[0.74rem] font-bold uppercase tracking-[0.14em] text-white transition-[background,transform,box-shadow] hover:bg-[#e96728] hover:shadow-[0_12px_28px_rgba(255,121,54,0.22)] sm:text-[0.78rem] sm:tracking-[0.2em]"
            >
              Complete my booking
            </Link>
            <p className="mt-6 border-t border-white/[0.08] pt-5 text-[0.76rem] leading-relaxed text-white/38">
              Estimates are non-binding until reviewed with your crew. Hangar rules, marina rules, special access,
              correction work, and unusual condition are always confirmed before work begins.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
