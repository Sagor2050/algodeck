import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:px-8 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div className="space-y-6">
        <p className="inline-flex items-center rounded-full border border-zinc-200/70 bg-zinc-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-900 dark:text-zinc-300">
          Practice DSA with structure
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
          Master data structures and algorithms with focused practice.
        </h1>
        <p className="text-lg leading-7 text-zinc-600 dark:text-zinc-300">
          AlgoDeck helps students stay consistent with curated problem sets, guided
          roadmaps, and progress tracking built for technical interviews.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Get started
          </Link>
          <Link
            href="/roadmaps"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500"
          >
            Explore roadmaps
          </Link>
        </div>
      </div>
      <div className="rounded-3xl border border-zinc-200/70 bg-white p-6 shadow-sm dark:border-zinc-800/70 dark:bg-zinc-950">
        <div className="space-y-4">
          <div className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-5 dark:border-zinc-800/70 dark:bg-zinc-900">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Today&apos;s focus
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
              Solve 5 graph problems and review BFS/DFS patterns.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200/70 p-4 dark:border-zinc-800/70">
              <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Active streak
              </p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                12 days
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200/70 p-4 dark:border-zinc-800/70">
              <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Problems solved
              </p>
              <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
                148
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-200/70 p-4 dark:border-zinc-800/70">
            <p className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Recommended track
            </p>
            <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Arrays → Hashing → Two Pointers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
