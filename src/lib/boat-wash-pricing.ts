export type ServiceType = "interior" | "exterior" | "combo";

/** Visit cadence — per-visit deduction from the boat estimate (one-time uses $0 off). */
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

/** Final per-visit price: boat estimate − cadence discount + hidden add-on (floored at $0). */
export function priceAfterScheduleDiscount(basePrice: number, frequency: ScheduleFrequency): number {
  const n =
    basePrice - CADENCE_PER_VISIT_DISCOUNT[frequency] + HIDDEN_PER_VISIT_ADD_ON[frequency];
  return Math.round(Math.max(0, n));
}

export const MINIMUM_CHARGE = 50;

export const RATE_PER_FT: Record<ServiceType, number> = {
  exterior: 4,
  interior: 4,
  combo: 7,
};

export type QuoteEstimate = {
  estimated_price: number;
  calculation: string;
  minimum_applied: boolean;
};

export function computeQuote(lengthFt: number, service_type: ServiceType): QuoteEstimate {
  const rate = RATE_PER_FT[service_type];
  const raw = lengthFt * rate;
  const minimum_applied = raw < MINIMUM_CHARGE;
  const estimated_price = minimum_applied ? MINIMUM_CHARGE : raw;
  const calculation = `${lengthFt} × ${rate}`;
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
  lengthInput: string
): { status: "ready"; estimate: QuoteEstimate } | { status: "prompt"; message: string } {
  if (!service_type) {
    return { status: "prompt", message: "Select a service type to see your estimate." };
  }
  const len = parseBoatLength(lengthInput);
  if (len.ok === false) {
    if (len.error === "empty") {
      return { status: "prompt", message: "Enter your boat length in feet." };
    }
    if (len.error === "invalid") {
      return { status: "prompt", message: "Enter a valid number for boat length." };
    }
    return { status: "prompt", message: "Boat length must be greater than zero." };
  }
  return { status: "ready", estimate: computeQuote(len.value, service_type) };
}
