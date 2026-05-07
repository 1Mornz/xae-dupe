import { Reveal } from "./reveal";

export function ProcessHow() {
  return (
    <section className="bg-navy px-8 py-20 lg:px-16 lg:py-28" id="process">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">The Process</div>
        </Reveal>
        <Reveal className="delay-100">
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-white">
            Simple from day one.
          </h2>
        </Reveal>
        <Reveal className="delay-200">
          <div className="my-6 h-[3px] w-12 bg-teal" />
        </Reveal>
        <div className="mt-16 grid grid-cols-1 border border-white/6 bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              title: "Tell Us What You Need",
              body: "Share the asset type, condition, location, access details, and finish goals. We'll confirm availability and the right service scope.",
              delay: "",
            },
            {
              n: "02",
              title: "We Scope the Detail",
              body: "We confirm materials, sensitive areas, product choices, timing, and any add-ons before the work starts.",
              delay: "delay-100",
            },
            {
              n: "03",
              title: "We Detail Carefully",
              body: "Interior, exterior, correction, and protection work is completed with a controlled process matched to the surface.",
              delay: "delay-200",
            },
            {
              n: "04",
              title: "You Review the Finish",
              body: "After service you get photos, a work summary, maintenance notes, and a simple path to approve the result.",
              delay: "delay-300",
            },
          ].map((card) => (
            <Reveal key={card.n} className={card.delay}>
              <div className="h-full bg-navy p-10 transition-[background,transform] duration-300 hover:-translate-y-1 hover:bg-teal/10">
                <div className="font-boat-head text-[3.8rem] font-normal leading-none text-teal/20">{card.n}</div>
                <h3 className="mt-4 font-boat-head text-2xl font-normal uppercase tracking-[0.04em] text-white">
                  {card.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.7] text-white/50">{card.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
