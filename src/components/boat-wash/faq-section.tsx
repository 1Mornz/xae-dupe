"use client";

import { useState } from "react";
import { Reveal } from "./reveal";

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: "Do you come to me, or do I drop the boat off?",
    a: "We are fully mobile. We come to your dock, marina, storage facility, lift, or trailer. Storage yards and some marinas may require owner approval, gate access, or facility permission, which we confirm before scheduling.",
  },
  {
    q: "Do I need to be present during the service?",
    a: "No. As long as we have access to the boat, we can handle everything and keep you updated via text. Most clients are not present during service.",
  },
  {
    q: "Are your products safe for my family and the water?",
    a: "Yes. We use a non-toxic, biodegradable, phosphate-free solution that is safe for your boat, upholstery stitching, all marine surfaces, your family, and the lake environment.",
  },
  {
    q: "Will the interior be left wet after cleaning?",
    a: "No. We use minimal water and dry all surfaces thoroughly before we leave. Preventing moisture buildup is the whole point of the service, so we take this seriously.",
  },
  {
    q: "Can you clean my boat while it's in the water?",
    a: "Yes. We can clean exterior surfaces down to the waterline and do our best to address algae below the waterline as well. Full correction services and deep cleaning require the boat to be on a lift or trailer.",
  },
  {
    q: "Do you need water or power on-site?",
    a: "No. We are fully self-contained and come equipped with everything we need. If water or power is available on-site it can help, but it is never required.",
  },
  {
    q: "What happens if the weather is bad?",
    a: "If weather prevents safe or effective service, we will reschedule at no additional cost. We will always communicate with you as early as possible.",
  },
  {
    q: "What if my boat has heavy mold or hasn't been cleaned in a long time?",
    a: "Moderate or heavy condition usually needs a separate initial reset quote. Once the boat is cleaned up, ongoing maintenance pricing can be lower because each visit is more predictable.",
  },
  {
    q: "When does payment happen?",
    a: "The cleanest flow is a service summary email with embedded photos, a one-tap rating, and a secure Stripe invoice link. You review the work first, then pay the invoice through Stripe.",
  },
  {
    q: "What if I'm not satisfied?",
    a: "The post-service rating gives you an easy way to flag an issue before paying. If something is off, let us know and we will make it right.",
  },
  {
    q: "Can Stripe handle invoicing for this?",
    a: "Yes. Stripe can host the invoice payment page and handle receipts, payment status, saved customers, and payment methods. Boat Wash can keep the photo report and satisfaction check on our side, then link directly to the Stripe invoice for payment.",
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
    <section className="bg-cream px-8 py-20 lg:px-16 lg:py-28" id="faq">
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

        <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={item.q} className={index % 2 === 1 ? "delay-100" : ""}>
                <div className="overflow-hidden rounded-[14px] border border-teal/12 bg-white">
                  <button
                    type="button"
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent px-6 py-5 text-left font-boat-body text-[0.9rem] font-medium text-navy transition-colors hover:bg-[#fff5ef] ${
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
                    <div className="min-h-0 overflow-hidden px-6">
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
