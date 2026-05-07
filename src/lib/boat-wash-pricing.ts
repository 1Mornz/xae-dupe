export type ServiceType = "interior" | "exterior" | "combo" | "spring_cleaning" | "storage_prep";
export type BoatType = "pontoon" | "ski" | "wakeboard" | "fishing" | "other" | "";
export type BoatCondition = "good" | "moderate" | "heavy" | "";

/** Visit cadence — per-visit deduction from the maintenance estimate (one-time uses $0 off). */
export type ScheduleFrequency = "monthly" | "bi_weekly" | "weekly" | "one_time";

/** Per-visit dollar amount off the estimate: monthly $10, bi-weekly $20, weekly $30, one-time $0. */
export const CADENCE_PER_VISIT_DISCOUNT: Record<ScheduleFrequency, number> = {
  monthly: 10,
  bi_weekly: 20,
  weekly: 30,
  one_time: 0,
};

/**
 * Internal per-visit add-on (not shown in the customer UI). One-time visits include +$50.
 */
const HIDDEN_PER_VISIT_ADD_ON: Record<ScheduleFrequency, number> = {
  monthly: 0,
  bi_weekly: 0,
  weekly: 0,
  one_time: 50,
};

/** Final per-visit price: base estimate minus cadence discount plus hidden add-on (floored at $0). */
export function priceAfterScheduleDiscount(basePrice: number, frequency: ScheduleFrequency): number {
  const n =
    basePrice - CADENCE_PER_VISIT_DISCOUNT[frequency] + HIDDEN_PER_VISIT_ADD_ON[frequency];
  return Math.round(Math.max(0, n));
}

export const MINIMUM_CHARGE = 95;

const SERVICE_PRICING: Record<
  Exclude<ServiceType, "spring_cleaning" | "storage_prep">,
  { base: number; perFt: number; minimum: number }
> = {
  exterior: { base: 42, perFt: 3.25, minimum: 95 },
  interior: { base: 58, perFt: 4.1, minimum: 125 },
  combo: { base: 82, perFt: 6.4, minimum: 165 },
};

const BOAT_TYPE_ADJUSTMENT: Record<Exclude<BoatType, "">, number> = {
  pontoon: 25,
  ski: 0,
  wakeboard: 30,
  fishing: 10,
  other: 0,
};

export type QuoteEstimate = {
  estimated_price: number;
  calculation: string;
  minimum_applied: boolean;
};

function lengthAccessFee(lengthFt: number): number {
  if (lengthFt <= 20) return 0;
  if (lengthFt <= 24) return 15;
  if (lengthFt <= 28) return 35;
  return 55;
}

export function computeQuote(
  lengthFt: number,
  service_type: Exclude<ServiceType, "spring_cleaning" | "storage_prep">,
  boat_type: BoatType = ""
): QuoteEstimate {
  const service = SERVICE_PRICING[service_type];
  const raw =
    service.base +
    lengthFt * service.perFt +
    lengthAccessFee(lengthFt) +
    (boat_type ? BOAT_TYPE_ADJUSTMENT[boat_type] : 0);
  const minimum_applied = raw < service.minimum;
  const estimated_price = minimum_applied ? service.minimum : raw;
  const calculation = "private rate schedule";
  return { estimated_price, calculation, minimum_applied };
}

export type LengthParseResult =
  | { ok: true; value: number }
  | { ok: false; error: "empty" | "invalid" | "non_positive" };

export function parseBoatLength(input: string): LengthParseResult {
  const t = input.trim();
  if (t === "") return { ok: false, error: "empty" };
  const n = Number(t);
  if (Number.isNaN(n)) return { ok: false, error: "invalid" };
  if (n <= 0) return { ok: false, error: "non_positive" };
  return { ok: true, value: n };
}

export function estimatePrompt(
  service_type: ServiceType | "",
  lengthInput: string,
  boat_type: BoatType = "",
  condition: BoatCondition = ""
):
  | { status: "ready"; estimate: QuoteEstimate }
  | { status: "review"; title: string; message: string }
  | { status: "prompt"; message: string } {
  if (!service_type) {
    return { status: "prompt", message: "Select a service type to see your estimate." };
  }
  if (service_type === "spring_cleaning" || service_type === "storage_prep") {
    return {
      status: "review",
      title: "Appointment quote",
      message:
        "Reset and protection services vary by condition, storage setup, access, and finish goals. Request a quote and we can assess the right scope.",
    };
  }
  if (condition === "moderate" || condition === "heavy") {
    return {
      status: "review",
      title: "Quick quote needed",
      message:
        "Moderate or heavy condition usually needs an initial reset price before maintenance pricing applies. We will review photos or schedule a quick visit first.",
    };
  }
  const len = parseBoatLength(lengthInput);
  if (len.ok === false) {
    if (len.error === "empty") {
      return { status: "prompt", message: "Enter the approximate length in feet." };
    }
    if (len.error === "invalid") {
      return { status: "prompt", message: "Enter a valid number for length." };
    }
    return { status: "prompt", message: "Length must be greater than zero." };
  }
  return { status: "ready", estimate: computeQuote(len.value, service_type, boat_type) };
}
