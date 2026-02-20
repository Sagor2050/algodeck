"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").toLowerCase();
    const password = String(formData.get("password") || "");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password.");
      setIsLoading(false);
      return;
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
      <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <section className="space-y-6">
            <p className="inline-flex items-center rounded-full border border-zinc-200/70 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-950 dark:text-zinc-300">
              Welcome back
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Continue your AlgoDeck journey.
            </h1>
            <p className="text-lg leading-7 text-zinc-600 dark:text-zinc-300">
              Pick up where you left off with personalized problem sets and
              progress tracking.
            </p>
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-6 shadow-sm dark:border-zinc-800/70 dark:bg-zinc-950">
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Today&apos;s focus
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    Dynamic Programming: 3 problems to solve
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-200/70 p-4 dark:border-zinc-800/70">
                    <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Streak
                    </p>
                    <p className="mt-2 text-2xl font-semibold">12 days</p>
                  </div>
                  <div className="rounded-2xl border border-zinc-200/70 p-4 dark:border-zinc-800/70">
                    <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Completed
                    </p>
                    <p className="mt-2 text-2xl font-semibold">148</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-zinc-200/70 bg-white p-8 shadow-sm dark:border-zinc-800/70 dark:bg-zinc-950">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold">Log in</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Enter your details to continue practicing.
                </p>
              </div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="password">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  {isLoading ? "Logging in..." : "Log in"}
                </button>
              </form>
              {error ? (
                <p className="text-sm text-rose-600 dark:text-rose-400">
                  {error}
                </p>
              ) : null}
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-zinc-900 hover:underline dark:text-white"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
