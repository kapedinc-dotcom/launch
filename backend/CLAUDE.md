<stack>
  Bun runtime, Hono web framework, Zod validation, Prisma ORM (SQLite), Better Auth.
</stack>

<structure>
  src/index.ts         — App entry, middleware, route mounting
  src/env.ts           — Zod-validated environment variables
  src/auth.ts          — Better Auth configuration (Email OTP)
  src/prisma.ts        — Prisma client singleton with SQLite pragmas
  src/types.ts         — Zod schemas (shared API contracts with frontend)
  src/routes/          — Route modules
    directories.ts     — Directory listing routes
    badges.ts          — Badge management routes
  prisma/schema.prisma — Database schema
  scripts/seed.ts      — Directory seed script
</structure>

<database>
  Prisma SQLite database at prisma/dev.db.
  Models: User, Session, Account, Verification, Directory, UserDirectory, Badge.

  To apply schema changes:
    bunx prisma db push

  To re-seed directories:
    bun run scripts/seed.ts
</database>

<auth>
  Better Auth with Email OTP plugin.
  Auth routes at /api/auth/* (handled by Better Auth, no envelope wrapper).
  Auth middleware populates c.get("user") and c.get("session") on all routes.
</auth>

<routes>
  All app routes return { data: ... } envelope. Auth routes are excluded.

  GET    /health                        — Health check
  GET/POST /api/auth/*                  — Better Auth (Email OTP sign-in)
  GET    /api/directories               — All directories with user submission status (auth required)
  PATCH  /api/directories/:id/status    — Update user's submission status for a directory (auth required)
  GET    /api/badges                    — User's badges (auth required)
  POST   /api/badges                    — Create badge (auth required)
  PUT    /api/badges/:id                — Update badge (auth required)
  DELETE /api/badges/:id                — Delete badge (auth required, 204 No Content)

  Status values: not_submitted | pending | submitted | listed | rejected
</routes>

<shared_types>
  Define all API contracts in src/types.ts as Zod schemas.
  This file is the single source of truth — both backend and frontend import from here.
  Key exports: DirectorySchema, UserDirectorySchema, DirectoryWithStatusSchema, BadgeSchema,
               StatusEnum, UpdateStatusSchema, CreateBadgeSchema, UpdateBadgeSchema
</shared_types>

<curl_testing>
  ALWAYS test APIs with cURL after implementing.
  Use $BACKEND_URL environment variable, never localhost.
  Verify response matches the Zod schema before telling frontend it's ready.
</curl_testing>
