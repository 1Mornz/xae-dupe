"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const fieldClass =
  "w-full rounded-[11px] border border-navy/[0.09] bg-white bg-linear-to-b from-white to-[#faf7f4] px-4 py-3 text-[0.92rem] font-medium tracking-[0.01em] text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(23,17,15,0.04)] outline-none transition-[border-color,box-shadow,background] duration-200 placeholder:text-boat-muted/55 focus:border-teal/35 focus:bg-white focus:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_0_0_3px_rgba(255,121,54,0.12)]";

const labelClass =
  "mb-2 block text-[0.64rem] font-bold uppercase tracking-[0.12em] text-navy/55 sm:text-[0.68rem] sm:tracking-[0.18em]";

const mockPlan = {
  name: "XAE Maintenance",
  status: "Active",
  cadence: "Monthly interior + exterior detail",
  nextService: "May 2, 2026",
  nextBilling: "May 1, 2026",
  amount: "$249 / month",
  asset: "Full-size vehicle detail",
  location: "Home garage",
};

const mockVisits = [
  { date: "May 2", window: "8:00 AM - 11:00 AM", status: "Scheduled" },
  { date: "Apr 10", window: "Completed", status: "Completed" },
  { date: "Mar 12", window: "Completed", status: "Completed" },
];

const mockActions = [
  "Pause service after the holiday weekend",
  "Update card on file once billing is connected",
  "Request an add-on correction treatment",
];

export function AccountAuth() {
  const searchParams = useSearchParams();
  const supabase = useMemo(() => getSupabaseBrowserClient(), []);
  const mode = useMemo(() => {
    const m = searchParams.get("mode");
    return m === "login" ? "login" : "signup";
  }, [searchParams]);
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRestoringSession, setIsRestoringSession] = useState(true);

  const isLogin = mode === "login";
  const isConfigured = Boolean(supabase);

  useEffect(() => {
    if (!supabase) {
      setIsRestoringSession(false);
      return;
    }

    let isMounted = true;

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!isMounted) {
        return;
      }

      if (sessionError) {
        setError(sessionError.message);
      }

      setSession(data.session ?? null);
      setIsRestoringSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) {
        return;
      }

      setSession(nextSession);
      setIsRestoringSession(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!supabase) {
      setError(
        "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your environment before using auth.",
      );
      return;
    }

    setIsLoading(true);
    setError(null);
    setMessage(null);

    if (isLogin) {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
      } else {
        setMessage("Signed in successfully.");
      }
      setIsLoading(false);
      return;
    }

    const redirectTo =
      typeof window === "undefined"
        ? undefined
        : `${window.location.origin}/account?mode=login`;

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setIsLoading(false);
      return;
    }

    if (data.session) {
      setMessage("Account created. Your mock dashboard is ready below.");
    } else {
      setMessage(
        "Account created. Check your inbox to confirm your email if confirmation is enabled in Supabase.",
      );
    }

    setIsLoading(false);
  }

  async function handleSignOut() {
    if (!supabase) {
      return;
    }

    setIsLoading(true);
    setError(null);
    setMessage(null);

    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setError(signOutError.message);
    } else {
      setMessage("Signed out.");
      setPassword("");
    }

    setIsLoading(false);
  }

  if (isRestoringSession) {
    return (
      <div className="mx-auto w-full max-w-[440px] rounded-[16px] border border-navy/[0.07] bg-white p-5 shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08)] sm:rounded-[20px] sm:p-8 md:p-10">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-teal">
          Account
        </p>
        <h1 className="mt-3 font-boat-head text-[clamp(2rem,4vw,2.75rem)] uppercase leading-[0.98] tracking-[0.04em] text-navy">
          Restoring session
        </h1>
        <div className="mt-6 space-y-3">
          <div className="h-12 animate-pulse rounded-xl bg-cream" />
          <div className="h-12 animate-pulse rounded-xl bg-cream" />
          <div className="h-36 animate-pulse rounded-2xl bg-cream" />
        </div>
      </div>
    );
  }

  if (session?.user) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="overflow-hidden rounded-[18px] border border-navy/[0.07] bg-white shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08)] sm:rounded-[28px]">
            <div className="bg-[radial-gradient(circle_at_top_left,rgba(255,121,54,0.18),transparent_36%),linear-gradient(135deg,#1d1714_0%,#2f211a_52%,#4c2b1f_100%)] px-5 py-6 text-white sm:px-8 sm:py-8 md:px-10">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/72">
                    Subscription management
                  </p>
                  <h1 className="mt-3 font-boat-head text-[clamp(2rem,11vw,4.2rem)] uppercase leading-[0.94] tracking-[0.03em] sm:leading-[0.92] sm:tracking-[0.05em]">
                    Detailing dashboard
                  </h1>
                  <p className="mt-3 max-w-xl text-[0.96rem] leading-relaxed text-white/80">
                    Signed in as {session.user.email}. The billing and schedule cards below are mocked for now so we can finalize the flow before live data is connected.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isLoading}
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/20 px-5 py-3 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-white transition hover:border-white/40 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:tracking-[0.18em]"
                >
                  {isLoading ? "Signing out..." : "Sign out"}
                </button>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <div className="rounded-[16px] border border-white/10 bg-white/8 p-4 backdrop-blur-sm sm:rounded-[20px] sm:p-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/62">
                    Current plan
                  </p>
                  <p className="mt-3 text-2xl font-semibold">{mockPlan.name}</p>
                  <p className="mt-2 text-sm text-white/72">{mockPlan.cadence}</p>
                </div>
                <div className="rounded-[16px] border border-white/10 bg-white/8 p-4 backdrop-blur-sm sm:rounded-[20px] sm:p-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/62">
                    Next service
                  </p>
                  <p className="mt-3 text-2xl font-semibold">{mockPlan.nextService}</p>
                  <p className="mt-2 text-sm text-white/72">{mockPlan.location}</p>
                </div>
                <div className="rounded-[16px] border border-white/10 bg-white/8 p-4 backdrop-blur-sm sm:rounded-[20px] sm:p-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/62">
                    Upcoming bill
                  </p>
                  <p className="mt-3 text-2xl font-semibold">{mockPlan.amount}</p>
                  <p className="mt-2 text-sm text-white/72">{mockPlan.nextBilling}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 px-5 py-6 sm:gap-6 sm:px-8 sm:py-8 md:px-10 xl:grid-cols-[1fr_0.95fr]">
              <section className="rounded-[18px] border border-navy/[0.07] bg-cream/55 p-5 sm:rounded-[24px] sm:p-6">
                <div className="flex flex-col gap-3 min-[460px]:flex-row min-[460px]:items-center min-[460px]:justify-between">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-navy/50">
                      Subscription snapshot
                    </p>
                    <h2 className="mt-2 text-[1.35rem] font-semibold text-navy">
                      Your service plan
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#e7f8ef] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#27724b]">
                    {mockPlan.status}
                  </span>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[18px] bg-white p-4 shadow-[0_8px_20px_rgba(23,17,15,0.04)]">
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy/45">
                      Asset
                    </dt>
                    <dd className="mt-2 text-[1rem] font-semibold text-navy">{mockPlan.asset}</dd>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[0_8px_20px_rgba(23,17,15,0.04)]">
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy/45">
                      Service location
                    </dt>
                    <dd className="mt-2 text-[1rem] font-semibold text-navy">{mockPlan.location}</dd>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[0_8px_20px_rgba(23,17,15,0.04)]">
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy/45">
                      Billing cadence
                    </dt>
                    <dd className="mt-2 text-[1rem] font-semibold text-navy">{mockPlan.amount}</dd>
                  </div>
                  <div className="rounded-[18px] bg-white p-4 shadow-[0_8px_20px_rgba(23,17,15,0.04)]">
                    <dt className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-navy/45">
                      Renewal date
                    </dt>
                    <dd className="mt-2 text-[1rem] font-semibold text-navy">{mockPlan.nextBilling}</dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-[24px] border border-navy/[0.07] bg-white p-6">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-navy/50">
                  Upcoming service
                </p>
                <h2 className="mt-2 text-[1.35rem] font-semibold text-navy">
                  Visit timeline
                </h2>
                <div className="mt-6 space-y-3">
                  {mockVisits.map((visit) => (
                    <div
                      key={`${visit.date}-${visit.status}`}
                      className="flex items-center justify-between gap-3 rounded-[16px] border border-navy/[0.07] px-4 py-4 sm:gap-4 sm:rounded-[18px]"
                    >
                      <div>
                        <p className="text-[0.95rem] font-semibold text-navy">{visit.date}</p>
                        <p className="mt-1 text-[0.84rem] text-boat-muted">{visit.window}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-navy/70 sm:text-[0.68rem] sm:tracking-[0.16em]">
                        {visit.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </section>

          <aside className="space-y-6">
            <section className="rounded-[18px] border border-navy/[0.07] bg-white p-5 shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08)] sm:rounded-[28px] sm:p-7">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-navy/50">
                Management actions
              </p>
              <h2 className="mt-2 text-[1.35rem] font-semibold text-navy">
                Mock controls
              </h2>
              <div className="mt-5 space-y-3">
                {mockActions.map((action) => (
                  <button
                    key={action}
                    type="button"
                    className="w-full rounded-[18px] border border-navy/[0.07] bg-cream/55 px-4 py-4 text-left text-[0.92rem] font-medium text-navy transition hover:border-teal/30 hover:bg-white"
                  >
                    {action}
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-[18px] border border-dashed border-teal/35 bg-[#fff7f1] p-5 sm:rounded-[28px] sm:p-7">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-teal">
                Integration note
              </p>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-boat-muted">
                This dashboard is intentionally mocked. Once the migration is applied, we can replace these cards with data from `profiles`, `customer_subscriptions`, and `service_visits`.
              </p>
            </section>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[440px]">
      <div className="rounded-[16px] border border-navy/[0.07] bg-white p-5 shadow-[0_24px_48px_-12px_rgba(23,17,15,0.08)] sm:rounded-[20px] sm:p-8 md:p-10">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-teal">
          {isLogin ? "Welcome back" : "Join XAE"}
        </p>
        <h1 className="mt-3 font-boat-head text-[clamp(2rem,4vw,2.75rem)] uppercase leading-[0.98] tracking-[0.04em] text-navy">
          {isLogin ? "Sign in" : "Create an account"}
        </h1>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-boat-muted">
          {isLogin
            ? "Access your dashboard to manage visits, billing, and subscription preferences."
            : "Set up your profile to book service, manage your plan, and keep your detail schedule organized."}
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="auth-email" className={labelClass}>
              Email
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={fieldClass}
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="auth-password" className={labelClass}>
              Password
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
              minLength={8}
              className={fieldClass}
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          {error ? (
            <p className="rounded-[14px] border border-[#f2c7c1] bg-[#fff5f3] px-4 py-3 text-[0.82rem] leading-relaxed text-[#9c342a]">
              {error}
            </p>
          ) : null}

          {message ? (
            <p className="rounded-[14px] border border-[#bfdccf] bg-[#f2fbf6] px-4 py-3 text-[0.82rem] leading-relaxed text-[#1e6a45]">
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isLoading || !isConfigured}
            className="mt-2 w-full rounded-full bg-teal px-4 py-3.5 text-[0.76rem] font-bold uppercase tracking-[0.14em] text-white transition-[background,box-shadow] hover:bg-[#e96728] hover:shadow-[0_12px_28px_rgba(255,121,54,0.22)] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[0.78rem] sm:tracking-[0.2em]"
          >
            {isLoading
              ? isLogin
                ? "Signing in..."
                : "Creating account..."
              : isLogin
                ? "Sign in"
                : "Create account"}
          </button>
        </form>

        <p className="mt-8 text-center text-[0.88rem] text-boat-muted">
          {isLogin ? (
            <>
              New to XAE?{" "}
              <Link
                href="/account?mode=signup"
                className="font-semibold text-teal underline decoration-teal/30 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy/30"
              >
                Create an account
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link
                href="/account?mode=login"
                className="font-semibold text-teal underline decoration-teal/30 underline-offset-4 transition-colors hover:text-navy hover:decoration-navy/30"
              >
                Sign in
              </Link>
            </>
          )}
        </p>

        <p className="mt-6 border-t border-navy/[0.06] pt-6 text-center text-[0.78rem] leading-relaxed text-boat-muted/90">
          {isConfigured
            ? "Email/password auth is live through Supabase. After sign-in, the subscription dashboard below is still using mock data."
            : "Add your Supabase anon key to .env.local to activate auth. The supplied project URL is already mirrored in .env.example."}
        </p>
      </div>
    </div>
  );
}
