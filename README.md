# Console — Personal Productivity Dashboard

Next.js 14 (App Router) · Neon Postgres · Vercel. Solo, no auth.
Three panels: **Tasks**, **Habits** (with streak rings), **Focus** (live timer → logged sessions).

---

## Deploy in ~10 minutes

### 1. Push to GitHub
```bash
git init && git add . && git commit -m "console v1"
# create a repo on github.com, then:
git remote add origin https://github.com/YOU/console.git
git push -u origin main
```

### 2. Create the Neon database (free)
- Go to **vercel.com → your project → Storage → Create Database → Neon** (or sign up at neon.tech).
- Vercel auto-injects `DATABASE_URL` into your project env. If you used neon.tech directly, copy the **pooled** connection string into Vercel → Settings → Environment Variables as `DATABASE_URL`.

### 3. Import to Vercel
- **vercel.com → Add New → Project →** pick your GitHub repo → Deploy.
- Framework auto-detects as Next.js. No build config needed.

### 4. Create the tables (run once)
After `DATABASE_URL` is set, from your machine:
```bash
export DATABASE_URL="postgresql://...your pooled neon string..."
npm install
npm run db:init
```
You'll see: `✅ Tables ready: tasks, habits, focus_sessions`

Reload your Vercel URL. Done.

---

## Run locally
```bash
cp .env.local.example .env.local   # paste your Neon URL into it
npm install
npm run db:init                    # one time
npm run dev                        # http://localhost:3000
```

---

## How it works
- **Server Component** (`app/page.tsx`) reads all three tables from Neon on load.
- **Client panels** mutate via REST routes under `app/api/*` with optimistic UI.
- **Streak logic** lives in `app/api/habits/[id]/toggle/route.ts`. A streak grows when you mark a habit on a consecutive day, resets to 1 on a broken chain, and rolls back cleanly if you un-mark today. Note: a missed day does **not** auto-zero your streak — it recomputes only when you next toggle. Intentional, forgiving behavior for a daily tool.

## What's deliberately NOT here (yet)
No auth, no calendar sync, no drag-and-drop, no recurring tasks. That's the point — ship, use it a week, then add only what you actually reach for.
