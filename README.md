# AlgoDeck

Full stack application for students to practice data structures and algorithms with structured roadmaps and progress tracking.

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env .env.local
```

Update the values in `.env.local` for your database and auth secret.

Start the development server:

```bash
npm run dev
```

## Database (Prisma)

Run migrations and generate the Prisma client:

```bash
npx prisma migrate dev --name init
```

## Project Structure

- `src/app`: App router pages and layouts
- `src/components`: Reusable UI components

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run lint checks
