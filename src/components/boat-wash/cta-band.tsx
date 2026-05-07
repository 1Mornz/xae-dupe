"use client";

import { useState, type FormEvent } from "react";

export function CtaBand() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!name || !phone) return;
    setSent(true);
  }

  return (
    <div
      className="relative overflow-hidden bg-gradient-to-br from-deep via-[#25140f] to-water px-5 py-18 text-center sm:px-8 sm:py-24 lg:px-16"
      id="contact"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,121,54,0.22)_0%,transparent_65%)]"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto max-w-[1200px]">
        <h2 className="mb-4 font-boat-script text-[clamp(2.75rem,13vw,5.1rem)] font-bold leading-[0.95] text-teal sm:leading-[0.92]">
          Ready for a detail that
          <br />
          <em className="text-white/95 italic">looks properly finished?</em>
        </h2>
        <p className="mx-auto mb-10 max-w-[480px] text-base leading-[1.7] text-white/55">
          Tell us what you want detailed and we&apos;ll get back to you with the right service scope and quote.
        </p>

        {!sent ? (
          <form
            className="mx-auto flex max-w-[520px] flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            onSubmit={handleSubmit}
          >
            <input
              name="name"
              type="text"
              placeholder="Your name"
              className="w-full min-w-0 flex-1 rounded-full border border-teal/20 bg-white/10 px-5 py-3.5 font-boat-body text-[0.9rem] text-white outline-none transition-[border-color] placeholder:text-white/35 focus:border-teal/70 sm:min-w-[200px]"
            />
            <input
              name="phone"
              type="tel"
              placeholder="Phone number (text preferred)"
              className="w-full min-w-0 flex-1 rounded-full border border-teal/20 bg-white/10 px-5 py-3.5 font-boat-body text-[0.9rem] text-white outline-none transition-[border-color] placeholder:text-white/35 focus:border-teal/70 sm:min-w-[200px]"
            />
            <button
              type="submit"
              className="w-full rounded-full border-none bg-teal px-8 py-3.5 font-boat-body text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e96728] sm:w-auto sm:text-[0.82rem] sm:tracking-[0.18em]"
            >
              Get My Quote
            </button>
          </form>
        ) : (
          <p className="text-base text-teal">Got it — we&apos;ll be in touch shortly.</p>
        )}

        <p className="mt-5 text-[0.78rem] tracking-[0.05em] text-white/35">No commitment. No spam. Just a quick reply.</p>
      </div>
    </div>
  );
}
