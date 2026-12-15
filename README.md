# Playground

My everyday boilerplate for testing things. When I want to try a library, an API, or an idea, I copy this and start coding instead of setting up a project.

## Base

TanStack Start, MUI, Biome, Bun test.

```sh
bunx degit heryTz/playground my-project
cd my-project
git init
bun install
bun run dev
```

## Base + auth

Everything in base, plus email/password auth with Better Auth + Drizzle on Postgres.

```sh
bunx degit heryTz/playground#auth my-project
cd my-project
git init
bun install
cp compose.env.example compose.env
cp .env.example .env   # then set BETTER_AUTH_SECRET (openssl rand -base64 32)
bun run services:up
bun run db:migrate
bun run db:seed       # optional: John Doe, test@example.com / password123
bun run dev
```
