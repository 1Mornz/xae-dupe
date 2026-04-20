"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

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
      className={`fixed inset-x-0 top-0 z-[100] flex items-center justify-between border-b px-8 py-5 transition-[background,box-shadow,border-color] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] lg:px-16 ${
        scrolled
          ? "border-teal/24 bg-deep/90 shadow-[0_2px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Boat Wash home">
        <Image
          src="/images/boatwash-logo-source.png"
          alt="Boat Wash logo"
          width={1024}
          height={1024}
          className="h-[75px] w-auto"
          priority
        />
      </Link>
      <ul className="flex list-none items-center gap-4 md:gap-10">
        <li className="hidden md:block">
          <Link
            href="/#services"
            className="text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
          >
            Services
          </Link>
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
            className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-[color,background,border-color] hover:border-teal/50 hover:bg-white/10 hover:text-white"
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
            className="rounded-full bg-teal px-4 py-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#e96728] md:px-5 md:text-[0.85rem] md:tracking-[0.16em]"
          >
            Get Started
          </Link>
        </li>
      </ul>
    </nav>
  );
}
