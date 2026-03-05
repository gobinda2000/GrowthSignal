Brand & Category Manager is a multi-tenant SaaS starter with Supabase + Hono.

## Project Structure

```
root/
  frontend/
  backend/
  migrations/
```

## Supabase Migration Workflow (No Docker)

We run SQL directly in the Supabase **SQL Editor**, but we keep every migration
in `migrations/` inside the repo. This is the source of truth.

Workflow:

1) Create or edit the next migration file in `migrations/`.
2) Copy the SQL into Supabase SQL Editor.
3) Execute it in production.
4) Commit the migration file to repo so history is preserved locally.

Do not create tables manually in the dashboard UI. Only use SQL editor + tracked
migration files.

## Frontend (Next.js)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Env vars (`frontend/.env.local`):

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Auth routes live under `/login`, `/signup`, with protected routes behind middleware.

## Backend (Hono)

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Env vars (`backend/.env`):

```bash
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
REDIS_HOST=localhost
REDIS_PORT=6379
FRONTEND_ORIGIN=http://localhost:3000
```

API routes:

- `GET /health`
- `GET/POST/PUT/DELETE /brands`
- `GET/POST/PUT/DELETE /categories`

Worker (mocked jobs):

```bash
cd backend
npm run worker
```
