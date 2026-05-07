"use client";

import { useState } from "react";
import { Reveal } from "./reveal";

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: "What does XAE Detailing work on?",
    a: "We detail boats, aircraft, cars, trucks, SUVs, and specialty vehicles. The products, process, access plan, and quote are adjusted to the asset and condition.",
  },
  {
    q: "Do you come to me, or do I drop off?",
    a: "It depends on the service. Many boat and vehicle details can be mobile, while aircraft and correction-heavy jobs may need hangar, garage, or facility coordination. We confirm access before scheduling.",
  },
  {
    q: "Do I need to be present during the service?",
    a: "Not always. If we have approved access and clear instructions, we can complete the work and keep you updated. Some aircraft, facility, or specialty jobs may require an owner or operator contact on-site.",
  },
  {
    q: "Are your products safe for delicate surfaces?",
    a: "We choose products based on the material, not a generic wash routine. Paint, gel coat, vinyl, leather, plastics, glass, aluminum, carpet, and brightwork each get handled with the right level of care.",
  },
  {
    q: "Can you do paint correction or ceramic coating?",
    a: "Yes. Correction and coating work are quoted separately because condition, size, access, and finish goals change the process. We review the surface first and explain the options.",
  },
  {
    q: "Do you need water or power on-site?",
    a: "Some services can be self-contained, and some are better with water, power, shade, drainage, or indoor space. We confirm what is needed before the appointment.",
  },
  {
    q: "What happens if the weather is bad?",
    a: "If weather prevents safe or effective work, we reschedule. Exterior correction, coatings, aircraft work, and certain marine services need controlled conditions.",
  },
  {
    q: "What if the vehicle, boat, or aircraft is in rough condition?",
    a: "Heavy mold, oxidation, staining, odor, pet hair, neglected interiors, or severe paint defects usually need an initial reset quote before maintenance pricing applies.",
  },
  {
    q: "When does payment happen?",
    a: "The cleanest flow is a service summary with photos, a quick review step, and a secure invoice link. You review the work first, then pay.",
  },
  {
    q: "What if I'm not satisfied?",
    a: "The post-service rating gives you an easy way to flag an issue before paying. If something is off, let us know and we will make it right.",
  },
  {
    q: "Do you offer recurring maintenance?",
    a: "Yes. Recurring plans are available for boats, fleets, daily drivers, and other assets that need to stay consistently clean and protected.",
  },
];

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      className={`flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/12 transition-[transform,background] duration-300 ${
        open ? "rotate-45 bg-teal/25" : ""
      }`}
    >
      <svg viewBox="0 0 12 12" className="size-2.5 text-teal" fill="none" stroke="currentColor" strokeWidth="2.5">
        <line x1="6" y1="2" x2="6" y2="10" />
        <line x1="2" y1="6" x2="10" y2="6" />
      </svg>
    </span>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-cream px-5 py-16 sm:px-8 sm:py-20 lg:px-16 lg:py-28" id="faq">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <div className="text-[0.72rem] font-bold uppercase tracking-[0.24em] text-teal">FAQ</div>
        </Reveal>
        <Reveal className="delay-100">
          <h2 className="mt-4 font-boat-head text-[clamp(2.7rem,5vw,4.5rem)] font-normal uppercase leading-[0.95] tracking-[0.03em] text-navy">
            Common questions.
          </h2>
        </Reveal>
        <Reveal className="delay-200">
          <div className="my-6 h-[3px] w-12 bg-teal" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-2">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={item.q} className={index % 2 === 1 ? "delay-100" : ""}>
                <div className="overflow-hidden rounded-[14px] border border-teal/12 bg-white">
                  <button
                    type="button"
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-4 py-4 text-left font-boat-body text-[0.88rem] font-medium leading-snug text-navy transition-colors hover:bg-[#fff5ef] sm:px-6 sm:py-5 sm:text-[0.9rem] ${
                      open ? "bg-[#fff5ef]" : ""
                    }`}
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {item.q}
                    <PlusIcon open={open} />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,padding] duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden px-4 sm:px-6">
                      <p className="text-[0.88rem] leading-[1.75] text-boat-muted">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
