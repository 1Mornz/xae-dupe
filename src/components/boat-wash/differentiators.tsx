import { Reveal } from "./reveal";

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-teal" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-teal" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 12l2 2 4-4" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-teal" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function Differentiators() {
  return (
    <section className="bg-navy px-8 py-20 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Why Boat Wash</div>
            <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-white">
              Not just clean.
              <br />
              Protected for life.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-[1.8] text-white/55">
              Most cleaners treat the surface. Ours goes deeper. Our proprietary solution penetrates porous
              marine materials, leaves a long-lasting protective barrier, and improves the boat with every
              repeated application.
            </p>
            <div className="mt-10 flex flex-col gap-5">
              <div className="flex gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <LayersIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Fully Mobile
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    We come to your dock, marina, lift, or trailer. No hauling, no drop-off, no downtime.
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <CheckCircleIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Nothing Extra Without Your Approval
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    We always communicate before doing any work beyond the agreed scope. No surprises on your
                    invoice.
                  </p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <ShieldIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Safe for Family, Boat, and Water
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    Non-toxic, biodegradable, phosphate-free formula. Safe for upholstery stitching, all marine
                    surfaces, and the lake itself.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="delay-200">
            <div className="rounded-[20px] border border-teal/20 bg-gradient-to-br from-teal/15 to-water/45 p-10">
              <div className="mb-5 inline-block rounded-full bg-teal/20 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-teal">
                Proprietary Formula
              </div>
              <h3 className="mb-6 font-boat-head text-[2rem] font-normal uppercase tracking-[0.04em] text-white">
                The Boat Wash Solution
              </h3>
              <div className="flex flex-col gap-4">
                {[
                  { label: "Formula", value: "Non-toxic, biodegradable, phosphate-free. Safe for frequent use on all marine surfaces." },
                  { label: "Action", value: "Deep-penetrating. Eliminates existing mold and mildew and leaves a lasting barrier to prevent return." },
                  { label: "Result", value: "Repeated applications actively improve the boat's condition over time — not just clean it." },
                  { label: "Coverage", value: "Vinyl, upholstery, fabrics, storage areas, bilge, enclosed spaces — everywhere mold develops." },
                  { label: "Protection", value: "Long-acting barrier keeps working between service visits for continuous prevention." },
                ].map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex gap-4 ${i < 4 ? "border-b border-white/[0.07] pb-4" : ""}`}
                  >
                    <div className="min-w-[90px] text-[0.72rem] font-bold uppercase tracking-[0.18em] text-teal">
                      {row.label}
                    </div>
                    <div className="text-[0.88rem] leading-[1.6] text-white/60">{row.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
