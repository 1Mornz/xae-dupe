import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AccountAuth } from "@/components/boat-wash/account-auth";

export const metadata: Metadata = {
  title: "Account — XAE Detailing",
  description: "Sign in or create an account to manage your visits and subscription.",
};

function AccountAuthFallback() {
  return (
    <div
      className="mx-auto w-full max-w-[440px] animate-pulse rounded-[20px] border border-navy/[0.07] bg-white p-10 shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08)]"
      aria-hidden
    >
      <div className="h-3 w-24 rounded bg-navy/10" />
      <div className="mt-4 h-10 w-3/4 rounded bg-navy/10" />
      <div className="mt-6 h-24 rounded-lg bg-navy/[0.06]" />
    </div>
  );
}

export default function AccountPage() {
  return (
    <>
      <Link
        href="/"
        className="fixed left-4 top-4 z-50 inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.1em] text-navy/55 transition-colors hover:text-navy sm:left-6 sm:top-6 sm:text-[0.82rem] sm:tracking-[0.14em] md:left-10 md:top-10"
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Back
      </Link>
      <main className="min-h-screen bg-cream px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24 md:pt-28 lg:px-16">
        <Suspense fallback={<AccountAuthFallback />}>
          <AccountAuth />
        </Suspense>
      </main>
    </>
  );
}
