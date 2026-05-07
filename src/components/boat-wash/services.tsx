import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";
import { xaeServices } from "@/lib/xae-services";

const featuredItems = [
  "Interior deep cleaning and material-safe treatment",
  "Exterior wash, decontamination, and surface refinement",
  "Paint, gel coat, brightwork, and trim protection",
  "Maintenance plans for recurring care",
  "Before and after photo documentation",
  "Clear recommendations before add-on work",
];

function ServiceList({ items }: { items: string[] }) {
  return (
    <ul className="flex list-none flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5 text-[0.87rem] text-boat-text">
          <span className="size-1.5 shrink-0 rounded-full bg-teal" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ServiceImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-[210px] overflow-hidden bg-water sm:h-[240px] lg:h-[240px]">
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,8,7,.04)_0%,rgba(9,8,7,.16)_100%),linear-gradient(135deg,rgba(255,121,54,.16)_0%,transparent_60%)]"
        aria-hidden
      />
      <Image src={src} alt={alt} fill className="scale-[1.02] object-cover object-center" sizes="(max-width: 900px) 100vw, 50vw" />
    </div>
  );
}

export function Services() {
  return (
    <section className="bg-cream px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28" id="services">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">What We Offer</div>
        </Reveal>
        <Reveal className="delay-100">
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
            Every surface,
            <br />
            properly handled.
          </h2>
        </Reveal>
        <Reveal className="delay-200">
          <div className="my-6 h-[3px] w-12 bg-teal" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-8 lg:grid-cols-2">
          <Reveal className="lg:col-span-2">
            <article className="group overflow-hidden rounded-[14px] border border-teal/12 bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(31,17,12,0.14)] sm:rounded-[18px] lg:grid lg:grid-cols-[1.2fr_1fr]">
              <div className="relative min-h-[200px] overflow-hidden bg-water lg:min-h-[300px]">
                <div
                  className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(9,8,7,.04)_0%,rgba(9,8,7,.16)_100%),linear-gradient(135deg,rgba(255,121,54,.16)_0%,transparent_60%)]"
                  aria-hidden
                />
                <Image
                  src="/images/xae-hero-detailing.png"
                  alt="XAE Detailing service bay with aircraft, boat, and vehicle"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <div className="p-6 sm:p-8">
                <div className="mb-4 inline-block rounded-full border border-teal/28 bg-teal/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-teal">
                  Full Detail
                </div>
                <h3 className="mb-3 font-boat-head text-[1.7rem] font-normal uppercase tracking-[0.03em] text-navy sm:text-[2rem]">
                  Interior + Exterior Care
                </h3>
                <p className="mb-5 text-[0.92rem] leading-[1.7] text-boat-muted">
                  A professional detailing service built around the asset in front of us: aircraft, boat, car,
                  truck, SUV, or specialty vehicle. Most clients start here when they want a complete reset.
                </p>
                <ServiceList items={featuredItems} />
              </div>
            </article>
          </Reveal>

          {xaeServices.map((service, index) => (
          <Reveal key={service.slug} className={index === 1 ? "delay-100" : index === 2 ? "delay-200" : ""}>
            <article className="overflow-hidden rounded-[14px] border border-teal/12 bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(31,17,12,0.14)] sm:rounded-[18px]">
              <ServiceImage
                src={service.image}
                alt={service.imageAlt}
              />
              <div className="p-6 sm:p-8">
                <div className="mb-4 inline-block rounded-full border border-teal/28 bg-teal/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-teal">
                  {service.eyebrow}
                </div>
                <h3 className="mb-3 font-boat-head text-[1.7rem] font-normal uppercase tracking-[0.03em] text-navy sm:text-[2rem]">
                  {service.shortTitle}
                </h3>
                <p className="mb-5 text-[0.92rem] leading-[1.7] text-boat-muted">
                  {service.heroCopy}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex w-full justify-center rounded-full bg-navy px-5 py-3 text-center text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-teal min-[420px]:w-auto sm:text-[0.75rem] sm:tracking-[0.16em]"
                >
                  View {service.shortTitle}
                </Link>
              </div>
            </article>
          </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
