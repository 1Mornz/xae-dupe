"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { xaeServices } from "@/lib/xae-services";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between gap-3 border-b px-4 py-3 transition-[background,box-shadow,border-color] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] sm:px-6 sm:py-4 lg:px-16 lg:py-5 ${
        scrolled
          ? "border-teal/24 bg-deep/90 shadow-[0_2px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <Link href="/" className="inline-flex shrink-0 items-center" aria-label="XAE Detailing home">
        <Image
          src="/images/xae-logo.svg"
          alt="XAE Detailing logo"
          width={720}
          height={220}
          className="h-[42px] w-auto sm:h-[54px] md:h-[66px]"
          priority
        />
      </Link>
      <ul className="flex min-w-0 list-none items-center gap-2 sm:gap-3 md:gap-10">
        <li className="group relative hidden md:block">
          <button
            type="button"
            className="flex items-center gap-2 text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
            aria-haspopup="true"
          >
            Services
            <svg
              viewBox="0 0 24 24"
              className="size-3.5"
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
          <div className="invisible absolute left-1/2 top-full mt-4 w-52 -translate-x-1/2 rounded-[14px] border border-white/10 bg-deep/96 p-2 opacity-0 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-md transition-[opacity,visibility,transform] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
            <Link
              href="/#services"
              className="block rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/58 transition-colors hover:bg-white/8 hover:text-white"
            >
              Overview
            </Link>
            {xaeServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block rounded-[10px] px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/58 transition-colors hover:bg-white/8 hover:text-white"
              >
                {service.shortTitle}
              </Link>
            ))}
          </div>
        </li>
        <li className="hidden md:block">
          <Link
            href="/#pricing"
            className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
          >
            Pricing
          </Link>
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
    </nav>
  );
}
