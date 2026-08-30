# AlgoDeck

A spaced-repetition study platform for CS fundamentals. AlgoDeck schedules DSA
quiz questions per user with an SM-2 algorithm — cards you recall poorly
resurface within a day, cards you know well stretch out to weeks — and tracks
mastery per topic (Arrays, Graphs, Trees, etc.) so you can see where to focus.

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Update `.env.local` with your database connection string and a generated
`NEXTAUTH_SECRET` (`openssl rand -base64 32`). The `AWS_*` values are only
needed for the S3-backed question images described below.

Start the development server:

```bash
npm run dev
```

## Database (Prisma)

Run migrations and generate the Prisma client:

```bash
npx prisma migrate dev
```

Seed the database with sample DSA questions (upserts topics, then questions):

```bash
npm run seed
```

## How scheduling works

- `src/lib/quiz.ts` implements the SM-2 algorithm as a pure function
  (`computeNextReview`), plus the queries that pick the next due card
  (`getDueCard`) and compute per-topic mastery (`getTopicMastery`).
- `CardState` (in `prisma/schema.prisma`) holds each user's per-question ease
  factor, interval, and next review date; `Attempt` is an immutable log of
  every answer and recall grade submitted.
- After answering a question, you self-grade your recall (Again / Hard / Good
  / Easy), which drives the next interval — the same model used by tools like
  Anki.

## Deployment (AWS)

The app is designed to run as a single Next.js instance on EC2 (behind Nginx,
via PM2) with Postgres co-located on the same box, and question images served
from S3 (`src/lib/s3.ts`). See `scripts/deploy.sh` for a manual deploy, or
trigger the `.github/workflows/deploy.yml` GitHub Action once `DEPLOY_HOST`
and `DEPLOY_SSH_KEY` secrets are configured. `.github/workflows/ci.yml` runs
lint, type-checking, and a build on every push/PR.

## Project Structure

- `src/app`: App router pages, layouts, and server actions (`src/app/actions`)
- `src/components`: Reusable UI components
- `src/lib`: Prisma client, SM-2 scheduling logic, and the S3 client
- `prisma`: Schema, migrations, and the seed script/data
- `scripts`, `.github/workflows`: Deployment tooling

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run lint checks
- `npm run seed`: Seed the database with sample questions
