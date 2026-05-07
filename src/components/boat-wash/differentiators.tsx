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
    <section className="bg-navy px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 sm:gap-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Why XAE</div>
            <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-white">
              Not just washed.
              <br />
              Finished and protected.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-[1.8] text-white/55">
              Professional detailing is surface care, material care, and protection in one workflow. We build
              each service around the asset, the environment it lives in, and the standard you expect when the
              work is complete.
            </p>
            <div className="mt-8 flex flex-col gap-5 sm:mt-10">
              <div className="flex gap-4 sm:gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <LayersIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Detail-Specific Scope
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    Boats, aircraft, and vehicles all need different products, tools, access planning, and finish
                    expectations. We quote and service them accordingly.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 sm:gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <CheckCircleIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Clear Approval Before Add-Ons
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    Correction, coatings, heavy cleanup, odor treatment, or seasonal prep are discussed before
                    additional work begins.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 sm:gap-5">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-teal/30 bg-teal/15">
                  <ShieldIcon />
                </div>
                <div>
                  <h4 className="font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-white">
                    Professional Surface Care
                  </h4>
                  <p className="text-[0.87rem] leading-[1.65] text-white/45">
                    We match cleaners, conditioners, polishes, and protectants to the material instead of using a
                    one-size-fits-all wash.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="delay-200">
            <div className="rounded-[16px] border border-teal/20 bg-gradient-to-br from-teal/15 to-water/45 p-5 sm:rounded-[20px] sm:p-10">
              <div className="mb-5 inline-block rounded-full bg-teal/20 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-teal">
                XAE Standard
              </div>
              <h3 className="mb-6 font-boat-head text-[2rem] font-normal uppercase tracking-[0.04em] text-white">
                The Detailing Method
              </h3>
              <div className="flex flex-col gap-4">
                {[
                  { label: "Inspect", value: "Review condition, materials, access, sensitive areas, and the finish standard before products touch the surface." },
                  { label: "Clean", value: "Remove dirt, stains, water spots, embedded buildup, and residue with surface-appropriate methods." },
                  { label: "Correct", value: "Polish, brighten, extract, and refine where the scope calls for more than a maintenance clean." },
                  { label: "Protect", value: "Apply waxes, sealants, coatings, conditioners, or dressing based on use and environment." },
                  { label: "Maintain", value: "Set a practical cadence so the finish stays easier to care for between full details." },
                ].map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-1.5 min-[460px]:flex-row min-[460px]:gap-4 ${i < 4 ? "border-b border-white/[0.07] pb-4" : ""}`}
                  >
                    <div className="min-w-[90px] text-[0.68rem] font-bold uppercase tracking-[0.14em] text-teal sm:text-[0.72rem] sm:tracking-[0.18em]">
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
