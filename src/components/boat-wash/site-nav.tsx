"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { xaeServices } from "@/lib/xae-services";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
        setMobileServicesOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between gap-3 border-b px-4 py-3 transition-[background,box-shadow,border-color] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] sm:px-6 sm:py-4 lg:px-16 lg:py-5 ${
        scrolled || mobileOpen
          ? "border-teal/24 bg-deep/90 shadow-[0_2px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <button
        type="button"
        className="inline-flex shrink-0 items-center md:hidden"
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setMobileOpen((open) => !open)}
      >
        <Image
          src="/images/xae-detailing-icon-white.png"
          alt="XAE Detailing logo"
          width={386}
          height={392}
          className="h-9 w-auto transition-transform duration-300 sm:h-10"
          priority
        />
      </button>
      <Link href="/" className="hidden shrink-0 items-center md:inline-flex" aria-label="XAE Detailing home">
        <Image
          src="/images/xae-detailing-logo-horizontal-white.png"
          alt="XAE Detailing logo"
          width={580}
          height={250}
          className="hidden h-12 w-auto md:block lg:h-14"
          priority
        />
      </Link>
      <ul className="flex min-w-0 list-none items-center gap-2 sm:gap-3 md:gap-10">
        <li
          className="group relative hidden md:block"
          onMouseEnter={() => setServicesOpen(true)}
          onMouseLeave={() => setServicesOpen(false)}
        >
          <button
            type="button"
            className="flex items-center gap-2 text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
            aria-haspopup="true"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((open) => !open)}
          >
            Services
            <svg
              viewBox="0 0 24 24"
              className={`size-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <div
            className={`absolute left-1/2 top-full mt-4 w-52 -translate-x-1/2 rounded-[14px] border border-white/10 bg-deep/96 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[opacity,visibility,transform] ${
              servicesOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
            }`}
          >
            <Link
              href="/#services"
              className="block rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/58 transition-colors hover:bg-white/8 hover:text-white"
              onClick={() => setServicesOpen(false)}
            >
              Overview
            </Link>
            {xaeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/58 transition-colors hover:bg-white/8 hover:text-white"
                onClick={() => setServicesOpen(false)}
              >
                {service.shortTitle}
              </Link>
            ))}
          </div>
        </li>
        <li className="hidden md:block">
          <Link
            href="/#process"
            className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
          >
            How It Works
          </Link>
        </li>
        <li className="hidden md:block">
          <Link
            href="/#faq"
            className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
          >
            FAQ
          </Link>
        </li>
        <li>
          <Link
            href="/account?mode=login"
            className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-[color,background,border-color] hover:border-teal/50 hover:bg-white/10 hover:text-white sm:size-10"
            aria-label="Account — sign in"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="12" cy="9" r="3.5" />
              <path d="M5.5 20.25c1.55-3.1 4.65-4.5 6.5-4.5s4.95 1.4 6.5 4.5" />
            </svg>
          </Link>
        </li>
        <li>
          <Link
            href="/#contact"
            className="rounded-full bg-teal px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#e96728] min-[380px]:px-4 min-[380px]:text-[0.74rem] sm:tracking-[0.12em] md:px-5 md:text-[0.85rem] md:tracking-[0.16em]"
          >
            Get Started
          </Link>
        </li>
      </ul>

      <div
        id="mobile-nav-menu"
        className={`absolute inset-x-0 top-full border-b border-teal/20 bg-deep/96 px-4 py-4 shadow-[0_22px_45px_rgba(0,0,0,0.34)] backdrop-blur-md transition-[opacity,visibility,transform] duration-300 md:hidden ${
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[12px] border border-white/10 bg-white/[0.04] px-4 py-3 text-left text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white/80"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((open) => !open)}
          >
            Services
            <svg
              viewBox="0 0 24 24"
              className={`size-4 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <div
            className={`grid transition-[grid-template-rows] duration-300 ${
              mobileServicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="mt-1 flex flex-col rounded-[12px] border border-white/10 bg-white/[0.03] p-2">
                <Link
                  href="/#services"
                  className="rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.13em] text-white/62"
                  onClick={closeMobileMenu}
                >
                  Overview
                </Link>
                {xaeServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.13em] text-white/62"
                    onClick={closeMobileMenu}
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/#process"
            className="rounded-[12px] px-4 py-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white/78 transition-colors hover:bg-white/[0.06]"
            onClick={closeMobileMenu}
          >
            How It Works
          </Link>
          <Link
            href="/#our-story"
            className="rounded-[12px] px-4 py-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white/78 transition-colors hover:bg-white/[0.06]"
            onClick={closeMobileMenu}
          >
            Our Story
          </Link>
          <Link
            href="/#faq"
            className="rounded-[12px] px-4 py-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white/78 transition-colors hover:bg-white/[0.06]"
            onClick={closeMobileMenu}
          >
            FAQ
          </Link>
          <Link
            href="/account?mode=login"
            className="rounded-[12px] px-4 py-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white/78 transition-colors hover:bg-white/[0.06]"
            onClick={closeMobileMenu}
          >
            Account
          </Link>
          <Link
            href="/#contact"
            className="mt-1 rounded-full bg-teal px-5 py-3 text-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e96728]"
            onClick={closeMobileMenu}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
