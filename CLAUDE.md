# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

AlgoDeck is a full-stack Next.js app for students to practice data structures and algorithms, with structured roadmaps and progress tracking. It is early-stage: authentication and an adaptive quiz MVP are in place; roadmaps/progress tracking are not yet built.

## ⚠️ Git commit conventions (high priority)

This repo is a public portfolio piece — recruiters browse the commit history directly, so it must read as the work of a professional developer:

- **Never bundle unrelated or multi-concern work into one commit.** When a change spans multiple concerns (schema/migration, core logic, server actions, UI, docs/infra), split it into one commit per concern — the size and scope of a single logically-consistent change, not the size of a whole feature.
- **Write conventional, why-focused commit messages** (`feat:`, `fix:`, `refactor:`, `docs:`, etc.), matching this repo's existing log style (`git log`).
- Still only commit when the user explicitly asks — this governs the *shape and quality* of commits whenever that happens, not a standing permission to commit proactively.

## Commands

```bash
npm install                              # install dependencies
npm run dev                              # start dev server (Next.js, Turbopack)
npm run build                            # production build
npm run start                            # start production server
npm run lint                             # eslint (flat config, eslint-config-next)
npm run seed                             # seed DB from prisma/seed.json via prisma/seed.ts

npx prisma migrate dev --name <name>     # create/apply a migration + regen client
npx prisma generate                      # regenerate Prisma client only
npx prisma studio                        # inspect DB data
```

There is no test suite configured in this repo (no test runner/scripts exist yet).

Environment: copy `.env` to `.env.local` and set `DATABASE_URL` (Postgres) and `NEXTAUTH_SECRET` before running dev/seed/migrate commands.

## Architecture

**Stack**: Next.js 16 (App Router) + React 19, NextAuth v4 (JWT sessions, Credentials provider), Prisma 6 + PostgreSQL, Tailwind CSS v4, TypeScript. Path alias `@/*` maps to `src/*`.

**Auth flow**: `src/auth.ts` defines `authOptions` (NextAuthOptions) used by both the NextAuth route handler (`src/app/api/auth/[...nextauth]/route.ts`) and server-side session checks (e.g. `getServerSession(authOptions)` in `src/app/quiz/page.tsx`). Credentials are verified against `User.hashedPassword` (bcrypt) in Prisma. Sessions are JWT-based; the `jwt`/`session` callbacks propagate `user.id` onto `session.user.id` (typed via `src/types/next-auth.d.ts`). Signup goes through a separate REST endpoint, `src/app/api/auth/register/route.ts`, which hashes the password and creates the `User` row directly (not through NextAuth) — login afterward goes through the Credentials provider. `src/app/providers.tsx` wraps the app in NextAuth's `SessionProvider` from `src/app/layout.tsx`.

**Data layer**: `src/lib/prisma.ts` exports a singleton `PrismaClient`, cached on `globalThis` in non-production to avoid exhausting DB connections from hot-reload. All DB access (Prisma models and raw queries) goes through this singleton. Schema is in `prisma/schema.prisma`, split into auth models (`User`, `Account`, `Session`, `VerificationToken` — standard NextAuth/Prisma adapter shape) and quiz models (`Question` → `Option` (1:many, exactly one `isCorrect`), `Question` → `Attempt` (1:many, keyed by NextAuth `userId` string, no FK relation to `User`)).

**Adaptive quiz**: Server actions in `src/app/actions/quizActions.ts` ("use server") implement the quiz logic:
- `getAdaptiveQuestion(userId)` — raw SQL weights question selection by the user's past failure count on each question (`ORDER BY (fails + 1) * random() DESC`), so questions the user gets wrong more often surface more frequently.
- `submitAttempt(userId, questionId, isCorrect)` — records an `Attempt` and calls `revalidatePath("/quiz")`.
- `getExplanation(questionId)` — reads/caches `Question.explanation`; the actual AI-generation call is a stub (`"AI logic goes here..."`) awaiting integration with an LLM provider.

`src/app/quiz/page.tsx` is a server component that redirects unauthenticated users to `/login`, fetches the first adaptive question server-side, and hands it to the client component `src/components/QuizCard.tsx`, which owns the interactive answer/feedback/next-question UI and calls the server actions above.

`src/lib/quiz.ts` exists but is currently empty — quiz logic so far lives in `quizActions.ts` instead.

**Seeding**: `prisma/seed.ts` wipes `Attempt`/`Option`/`Question` and reloads them from `prisma/seed.json` (currently 10 DSA questions across topics). Run after migrating a fresh DB.

**UI**: Tailwind v4 (via `@tailwindcss/postcss`), Geist fonts loaded in `src/app/layout.tsx`. Dark mode is done via Tailwind `dark:` classes (see `src/app/page.tsx`, `QuizCard.tsx`), not a theme context/provider.
