import { Reveal } from "./reveal";

export function OurStory() {
  return (
    <section className="bg-navy px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28" id="our-story">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Our Story</div>
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-white">
            Built on craft,
            <br />
            family, and care.
          </h2>
          <div className="my-6 h-[3px] w-12 bg-teal" />
          <p className="max-w-[430px] text-[0.95rem] leading-[1.8] text-white/55">
            XAE Detailing began with a simple decision: step away from the corporate world and build something
            more personal, hands-on, and rewarding.
          </p>
        </Reveal>

        <Reveal className="delay-100">
          <div className="border-l border-teal/30 pl-5 sm:pl-8">
            <div className="flex flex-col gap-5 text-[0.95rem] leading-[1.85] text-white/62">
              <p>
                I grew up around cars, boats, and planes, and I have always loved the machines people care about
                most. After high school, I worked in automotive prototyping, learning how to sculpt, form, weld,
                paint, polish, and turn an idea on paper into something real. That satisfaction of making
                something look and feel finished never left me.
              </p>
              <p>
                Years later, after building a successful electronics business, I kept coming back to one question:
                what work do I actually love doing every day? The answer was clear. I love building reliable
                systems, and I love making vehicles look their absolute best.
              </p>
              <p>
                Today, XAE Detailing brings those two passions together. We pair old-school craftsmanship with
                smart, repeatable processes so every boat, aircraft, daily driver, or weekend classic gets careful,
                consistent attention. My children are part of the business too, helping shape the marketing,
                finance, engineering, and technology behind the scenes.
              </p>
              <p>
                What matters most is how it feels when you work with us: technology quietly keeping things smooth,
                and real people putting warm, personal care front and center. When you trust us with something you
                value, we treat it like it matters, because it does.
              </p>
            </div>
            <p className="mt-8 font-boat-script text-[clamp(2rem,5vw,3.2rem)] italic leading-none text-teal">
              Welcome to XAE Detailing. Let&apos;s make it shine.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
