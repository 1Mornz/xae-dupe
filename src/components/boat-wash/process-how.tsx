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
              title: "You Request Service",
              body: "Tell us your boat type, condition, location, access details, and preferred day. We'll confirm availability and pricing within one business day.",
              delay: "",
            },
            {
              n: "02",
              title: "We Confirm by Text",
              body: "Before every visit you'll get a text to confirm, adjust service scope, or add any special requests. No app required.",
              delay: "delay-100",
            },
            {
              n: "03",
              title: "We Show Up and Work",
              body: "You don't need to be present. As long as we have access, we handle everything and keep you updated along the way.",
              delay: "delay-200",
            },
            {
              n: "04",
              title: "You Review and Pay",
              body: "After service you get photos, a work summary, a simple rating prompt, and a secure Stripe invoice link when everything looks right.",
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
