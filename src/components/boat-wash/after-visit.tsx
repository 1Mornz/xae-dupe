import { Reveal } from "./reveal";

const steps = [
  { n: "1", title: "Confirmation Text", body: "We reach out before arrival so you can confirm, adjust, or add anything." },
  { n: "2", title: "We Do the Work", body: "No need to be present. We handle everything and document the whole job." },
  { n: "3", title: "Photo Report", body: "Before and after photos embedded with a short summary of everything completed." },
  { n: "4", title: "Easy Checkout", body: "Tap a quick rating, then pay through the secure Stripe invoice link when everything looks right." },
];

export function AfterVisit() {
  return (
    <section className="bg-foam px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">After Every Visit</div>
        </Reveal>
        <Reveal className="delay-100">
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
            You&apos;re always in control.
          </h2>
        </Reveal>
        <Reveal className="delay-200">
          <div className="my-6 h-[3px] w-12 bg-teal" />
        </Reveal>

        <div className="relative mt-10 grid grid-cols-1 gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          <div
            className="pointer-events-none absolute left-[10%] right-[10%] top-10 z-0 hidden h-px bg-gradient-to-r from-transparent via-teal to-transparent lg:block"
            aria-hidden
          />
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              className={i === 1 ? "delay-100" : i === 2 ? "delay-200" : i === 3 ? "delay-300" : ""}
            >
              <div className="group relative z-[1] px-2 text-center sm:px-6">
                <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full border-2 border-teal/30 bg-white font-boat-head text-[1.6rem] font-normal text-teal transition-[border-color,background,color] duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white sm:mb-6 sm:size-20 sm:text-[1.9rem]">
                  {s.n}
                </div>
                <h4 className="mb-2 font-boat-head text-[1.35rem] font-normal uppercase tracking-[0.03em] text-navy">
                  {s.title}
                </h4>
                <p className="text-[0.85rem] leading-[1.65] text-boat-muted">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
