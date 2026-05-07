import Image from "next/image";
import Link from "next/link";
import type { XaeService } from "@/lib/xae-services";
import { xaeServices } from "@/lib/xae-services";
import { CtaBand } from "@/components/boat-wash/cta-band";
import { Reveal } from "@/components/boat-wash/reveal";
import { SiteFooter } from "@/components/boat-wash/site-footer";
import { SiteNav } from "@/components/boat-wash/site-nav";

export function XaeServicePage({ service }: { service: XaeService }) {
  return (
    <>
      <SiteNav />
      <main>
        <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-deep px-8 pb-20 pt-36 lg:px-16">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 72% 74%, rgba(255,121,54,.18) 0%, transparent 68%), linear-gradient(175deg, #090807 0%, #17110f 48%, #281712 100%)",
            }}
          />
          <div className="relative z-[1] mx-auto grid w-full max-w-[1200px] gap-12 lg:grid-cols-[minmax(0,620px)_minmax(320px,480px)] lg:items-center">
            <div>
              <div className="mb-8 inline-block rounded-full border border-teal/35 bg-teal/10 px-4 py-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">
                {service.eyebrow}
              </div>
              <h1 className="font-boat-script text-[clamp(3.9rem,8vw,7rem)] font-bold leading-[0.9] tracking-[-0.03em] text-teal">
                {service.shortTitle}
                <br />
                <em className="text-white/92 italic">by XAE.</em>
              </h1>
              <p className="mt-7 max-w-[560px] text-base leading-[1.85] text-white/68">{service.heroCopy}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className="rounded-full bg-teal px-8 py-4 text-[0.8rem] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#e96728]"
                >
                  Request Quote
                </Link>
                <Link
                  href="/#services"
                  className="rounded-full border border-teal/35 bg-teal/10 px-8 py-4 text-[0.8rem] font-bold uppercase tracking-[0.18em] text-white/88 transition-colors hover:bg-teal/15 hover:text-white"
                >
                  All Services
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white/5 shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
              <div
                className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,8,7,.02)_0%,rgba(9,8,7,.12)_45%,rgba(9,8,7,.44)_100%),linear-gradient(135deg,rgba(255,121,54,.18)_0%,transparent_55%)]"
                aria-hidden
              />
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 480px"
                priority
              />
            </div>
          </div>
        </section>

        <section className="bg-cream px-8 py-20 lg:px-16 lg:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Reveal>
              <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Overview</div>
              <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
                {service.title}
              </h2>
              <div className="my-6 h-[3px] w-12 bg-teal" />
              <p className="text-[0.95rem] leading-[1.85] text-boat-muted">{service.overview}</p>
            </Reveal>
            <Reveal className="delay-100">
              <div className="rounded-[20px] border border-teal/12 bg-white p-8 shadow-[0_24px_60px_rgba(31,17,12,0.08)]">
                <h3 className="font-boat-head text-[2rem] font-normal uppercase tracking-[0.03em] text-navy">
                  What We Handle
                </h3>
                <ul className="mt-6 flex list-none flex-col gap-3">
                  {service.services.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.92rem] leading-[1.65] text-boat-text">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-navy px-8 py-20 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-[1200px]">
            <Reveal>
              <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Service Flow</div>
              <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-white">
                How the detail works.
              </h2>
              <div className="my-6 h-[3px] w-12 bg-teal" />
            </Reveal>
            <div className="mt-14 grid grid-cols-1 border border-white/6 bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
              {service.process.map((step, index) => (
                <Reveal key={step} className={index === 1 ? "delay-100" : index === 2 ? "delay-200" : index === 3 ? "delay-300" : ""}>
                  <div className="h-full bg-navy p-8 transition-[background,transform] duration-300 hover:-translate-y-1 hover:bg-teal/10">
                    <div className="font-boat-head text-[3.3rem] font-normal leading-none text-teal/20">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="mt-4 text-[0.9rem] leading-[1.75] text-white/58">{step}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-foam px-8 py-20 lg:px-16 lg:py-28">
          <div className="mx-auto max-w-[1200px]">
            <Reveal>
              <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">Care Notes</div>
              <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
                Built around real use.
              </h2>
              <div className="my-6 h-[3px] w-12 bg-teal" />
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {service.care.map((item) => (
                <Reveal key={item.label}>
                  <div className="h-full rounded-[18px] border border-teal/12 bg-white p-7">
                    <h3 className="font-boat-head text-[1.55rem] font-normal uppercase tracking-[0.03em] text-navy">
                      {item.label}
                    </h3>
                    <p className="mt-3 text-[0.9rem] leading-[1.7] text-boat-muted">{item.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-cream px-8 py-16 lg:px-16">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 border-t border-teal/12 pt-10 md:flex-row md:items-center md:justify-between">
            <p className="font-boat-head text-[1.7rem] uppercase tracking-[0.04em] text-navy">
              Explore another service
            </p>
            <div className="flex flex-wrap gap-3">
              {xaeServices
                .filter((item) => item.slug !== service.slug)
                .map((item) => (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className="rounded-full border border-teal/24 bg-white px-5 py-3 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-navy transition-colors hover:border-teal hover:text-teal"
                  >
                    {item.shortTitle}
                  </Link>
                ))}
            </div>
          </div>
        </section>
        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}
