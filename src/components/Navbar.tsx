"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const firstName = session?.user?.name?.trim().split(" ")[0];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/70 bg-white/80 backdrop-blur dark:border-zinc-800/60 dark:bg-black/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            AlgoDeck
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300 md:flex">
          <Link href="/quiz" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            Quiz
          </Link>
          <Link href="/problems" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            Problems
          </Link>
          <Link href="/roadmaps" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            Roadmaps
          </Link>
          <Link href="/leaderboard" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            Leaderboard
          </Link>
          <Link href="/about" className="transition-colors hover:text-zinc-900 dark:hover:text-white">
            About
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              {firstName ? (
                <span className="hidden text-sm font-medium text-zinc-600 dark:text-zinc-300 md:inline-flex">
                  Hi, {firstName}
                </span>
              ) : null}
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 md:inline-flex"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
