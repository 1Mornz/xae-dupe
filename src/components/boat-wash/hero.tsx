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
          className="pointer-events-none absolute bottom-[5%] right-[10%] size-[400px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[5%] right-[10%] size-[650px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15 [animation-delay:2.5s]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-[5%] right-[10%] size-[900px] animate-[ripple-expand_8s_linear_infinite] rounded-full border border-teal/15 [animation-delay:5s]"
          aria-hidden
        />
      </div>

      <svg
        className="pointer-events-none absolute -right-[60px] -bottom-5 w-[55vw] max-w-[820px] opacity-[0.045]"
        viewBox="0 0 800 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <path d="M50 300 Q200 200 400 220 Q600 240 750 300 L750 340 L50 340 Z" fill="white" />
        <path d="M200 220 L250 80 L350 80 L400 220" fill="white" />
        <rect x="230" y="80" width="140" height="5" rx="2" fill="white" />
        <line x1="280" y1="80" x2="280" y2="40" stroke="white" strokeWidth="4" />
        <path d="M280 40 L380 80 L280 80 Z" fill="white" />
      </svg>

      <div className="relative z-[2] mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-8 pb-24 pt-32 lg:grid-cols-[minmax(0,680px)_minmax(320px,460px)] lg:gap-14 lg:px-16 lg:pt-32">
        <div className="relative z-[2]">
          <div
            className="mb-8 inline-block rounded-full border border-teal/35 bg-teal/10 px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_both]"
          >
            Mobile Boat Cleaning Service
          </div>
          <h1 className="max-w-[680px] font-boat-script text-[clamp(4.4rem,9vw,8.2rem)] font-bold leading-[0.9] tracking-[-0.03em] text-teal animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.15s_both]">
            Your boat,
            <br />
            <em className="text-white/92 italic">always ready.</em>
          </h1>
          <p className="mt-7 max-w-[500px] animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.3s_both] text-base leading-[1.85] text-white/68">
            Subscription-based interior and exterior cleaning that helps keep mold, mildew, dirt, and water
            spots from taking over. We come to you - dock, lift, marina, or trailer.
          </p>
          <div className="mt-11 flex flex-wrap gap-4 animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.45s_both]">
            <Link
              href="#contact"
              className="inline-block rounded-full bg-teal px-9 py-4 text-[0.82rem] font-bold uppercase tracking-[0.18em] text-white shadow-none transition-[background,transform,box-shadow] hover:-translate-y-0.5 hover:bg-[#e96728] hover:shadow-[0_16px_30px_rgba(255,121,54,0.28)]"
            >
              Get a Quote
            </Link>
            <Link
              href="#services"
              className="inline-block rounded-full border border-teal/35 bg-teal/10 px-9 py-4 text-[0.82rem] font-bold uppercase tracking-[0.18em] text-white/88 transition-[border-color,color,background] hover:border-teal/70 hover:bg-teal/15 hover:text-white"
            >
              See Services
            </Link>
          </div>
          <div className="mt-20 flex flex-wrap gap-12 animate-[fade-up_0.8s_cubic-bezier(0.25,0.46,0.45,0.94)_0.6s_both]">
            <div>
              <div className="font-boat-head text-[2.6rem] font-normal tracking-[0.03em] text-white">
                25<span className="text-teal">%</span>
              </div>
              <div className="mt-0.5 text-[0.76rem] uppercase tracking-[0.16em] text-white/40">
                Weekly plan savings
              </div>
            </div>
            <div>
              <div className="font-boat-head text-[2.6rem] font-normal tracking-[0.03em] text-white">
                100<span className="text-teal">%</span>
              </div>
              <div className="mt-0.5 text-[0.76rem] uppercase tracking-[0.16em] text-white/40">
                Mobile — we come to you
              </div>
            </div>
            <div>
              <div className="font-boat-head text-[2.6rem] font-normal tracking-[0.03em] text-white">
                0<span className="text-teal">%</span>
              </div>
              <div className="mt-0.5 text-[0.76rem] uppercase tracking-[0.16em] text-white/40">
                Effort required from you
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-[2] w-full max-w-[560px] justify-self-stretch lg:max-w-none lg:w-[min(100%,460px)] lg:justify-self-end">
          <div
            className="pointer-events-none absolute rounded-[28px] border border-white/12"
            style={{ inset: "-18px 18px 18px -18px" }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-[22px] left-[30%] right-[-28px] h-[120px] bg-[radial-gradient(circle,rgba(255,121,54,.28)_0%,transparent_72%)] blur-[10px]"
            aria-hidden
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-white/5 shadow-[0_32px_80px_rgba(0,0,0,0.35)] lg:aspect-[4/5]">
            <div
              className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,8,7,.05)_0%,rgba(9,8,7,.08)_35%,rgba(9,8,7,.42)_100%),linear-gradient(135deg,rgba(255,121,54,.18)_0%,transparent_55%)]"
              aria-hidden
            />
            <Image
              src="/images/hero-marina-cleaning.png"
              alt="Professional boat cleaning service at a calm marina"
              fill
              className="object-cover [object-position:64%_center]"
              sizes="(max-width: 1024px) 100vw, 460px"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] uppercase tracking-[0.15em] text-white/30">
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
