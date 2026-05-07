import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-deep">
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 80%, rgba(255,121,54,.16) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 20% 40%, rgba(255,121,54,.18) 0%, transparent 60%), linear-gradient(175deg, #090807 0%, #17110f 45%, #281712 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(180deg, rgba(255,255,255,.025) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div
          className="pointer-events-none absolute bottom-[5%] right-[10%] hidden size-[400px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15 sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[5%] right-[10%] hidden size-[650px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15 [animation-delay:2.5s] sm:block"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[5%] right-[10%] hidden size-[900px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15 [animation-delay:5s] sm:block"
          aria-hidden
        />
      </div>

      <svg
        className="pointer-events-none absolute -right-[60px] -bottom-5 hidden w-[55vw] max-w-[820px] opacity-[0.045] sm:block"
        viewBox="0 0 800 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path d="M70 305 C180 230 315 210 450 230 C575 248 675 278 760 330" stroke="white" strokeWidth="34" strokeLinecap="round" />
        <path d="M110 235 C235 175 350 160 500 178 C615 192 700 220 760 255" stroke="white" strokeWidth="20" strokeLinecap="round" />
        <path d="M170 150 C300 112 430 110 610 136" stroke="white" strokeWidth="14" strokeLinecap="round" />
      </svg>

      <div className="relative z-[2] mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32 lg:grid-cols-[minmax(0,680px)_minmax(320px,460px)] lg:gap-14 lg:px-16 lg:pt-32">
        <div className="relative z-20">
          <div
            className="mb-6 inline-block max-w-full rounded-full border border-teal/35 bg-teal/10 px-3.5 py-2 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-teal animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_both] sm:mb-8 sm:px-4 sm:text-[0.72rem] sm:tracking-[0.24em]"
          >
            Plane, Boat, and Vehicle Detailing
          </div>
          <h1 className="max-w-[680px] font-boat-script text-[clamp(3.25rem,16vw,8.2rem)] font-bold leading-[0.92] text-teal animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.15s_both] sm:leading-[0.9] sm:tracking-[-0.03em]">
            XAE Detailing,
            <br />
            <em className="text-white/92 italic">professionally finished.</em>
          </h1>
          <p className="mt-6 max-w-[500px] animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.3s_both] text-[0.95rem] leading-[1.75] text-white/68 sm:mt-7 sm:text-base sm:leading-[1.85]">
            Professional detailing for aircraft, boats, cars, trucks, and specialty vehicles. We clean,
            correct, protect, and maintain high-value surfaces with a careful process built around your
            equipment, location, and finish goals.
          </p>
          <div className="mt-8 flex flex-col gap-3 animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.45s_both] min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-11 sm:gap-4">
            <Link
              href="#contact"
              className="inline-block rounded-full bg-teal px-7 py-3.5 text-center text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white shadow-none transition-[background,transform,box-shadow] hover:-translate-y-0.5 hover:bg-[#e96728] hover:shadow-[0_16px_30px_rgba(255,121,54,0.28)] sm:px-9 sm:py-4 sm:text-[0.82rem] sm:tracking-[0.18em]"
            >
              Get a Quote
            </Link>
            <Link
              href="#services"
              className="inline-block rounded-full border border-teal/35 bg-teal/10 px-7 py-3.5 text-center text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white/88 transition-[border-color,color,background] hover:border-teal/70 hover:bg-teal/15 hover:text-white sm:px-9 sm:py-4 sm:text-[0.82rem] sm:tracking-[0.18em]"
            >
              See Services
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-4 animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.6s_both] sm:mt-20 sm:flex sm:flex-wrap sm:gap-12">
            <div>
              <div className="font-boat-head text-[2rem] font-normal tracking-[0.03em] text-white sm:text-[2.6rem]">
                3<span className="text-teal">X</span>
              </div>
              <div className="mt-0.5 text-[0.62rem] uppercase leading-snug tracking-[0.1em] text-white/40 sm:text-[0.76rem] sm:tracking-[0.16em]">
                Air, land, and water
              </div>
            </div>
            <div>
              <div className="font-boat-head text-[2rem] font-normal tracking-[0.03em] text-white sm:text-[2.6rem]">
                100<span className="text-teal">%</span>
              </div>
              <div className="mt-0.5 text-[0.62rem] uppercase leading-snug tracking-[0.1em] text-white/40 sm:text-[0.76rem] sm:tracking-[0.16em]">
                Detail-focused process
              </div>
            </div>
            <div>
              <div className="font-boat-head text-[2rem] font-normal tracking-[0.03em] text-white sm:text-[2.6rem]">
                1<span className="text-teal">:</span>1
              </div>
              <div className="mt-0.5 text-[0.62rem] uppercase leading-snug tracking-[0.1em] text-white/40 sm:text-[0.76rem] sm:tracking-[0.16em]">
                Quoting and care plans
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-[560px] justify-self-stretch lg:max-w-none lg:w-[min(100%,460px)] lg:justify-self-end">
          <div
            className="pointer-events-none absolute hidden rounded-[28px] border border-white/12 sm:block"
            style={{ inset: "-18px 18px 18px -18px" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-[22px] left-[30%] right-[-28px] h-[120px] bg-[radial-gradient(circle,rgba(255,121,54,.28)_0%,transparent_72%)] blur-[10px]"
            aria-hidden
          />
          <div className="relative aspect-[16/11] overflow-hidden rounded-[20px] bg-white/5 shadow-[0_22px_54px_rgba(0,0,0,0.32)] sm:rounded-[28px] sm:shadow-[0_32px_80px_rgba(0,0,0,0.35)] lg:aspect-[4/5]">
            <div
              className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,8,7,.05)_0%,rgba(9,8,7,.08)_35%,rgba(9,8,7,.42)_100%),linear-gradient(135deg,rgba(255,121,54,.18)_0%,transparent_55%)]"
              aria-hidden
            />
            <Image
              src="/images/xae-hero-detailing.png"
              alt="Professional XAE Detailing service bay with aircraft, boat, and vehicle"
              fill
              className="object-cover [object-position:64%_center]"
              sizes="(max-width: 1024px) 100vw, 460px"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-white/30 sm:flex">
        <div className="flex animate-bounce-scroll flex-col items-center gap-2">
          Scroll
          <span
            className="block h-10 w-px bg-gradient-to-b from-teal/70 to-transparent"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
