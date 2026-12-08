# OnDeck — Daily To-Do & On Deck Queue PWA

A responsive, modern To-Do List Progressive Web App (PWA) built with **Next.js (App Router)**, **Tailwind CSS**, **@dnd-kit**, **Lucide Icons**, **Neon Serverless Postgres**, and **Neon Auth**.

---

## Highlights & Features

1. **Daily Task Management & Drag-and-Drop Reordering**:
   - Touch & pointer drag handles powered by `@dnd-kit/core` and `@dnd-kit/sortable`.
   - Tuned touch sensors with activation constraints that allow fluid vertical scrolling while enabling immediate hold-and-drag reordering.
   - Inline title editing, color tags, expandable notes, and fast deletion.

2. **Automatic Daily Rollover**:
   - Automatically migrates uncompleted tasks from past days into **Today** on launch or date rollover.
   - Completed past tasks are preserved in the **History** tab.
   - Displays a banner highlighting rolled-over tasks.

3. **On Deck Queue & Automatic Pulls**:
   - Keep backlog tasks, side projects, and next-up ideas ready in the **On Deck** tab.
   - **Auto-Pull**: Completing 100% of today's active tasks celebrates with confetti (`canvas-confetti`), chimes audio feedback, and pulls **one random task** from On Deck into Today.
   - Guards against duplicate triggers within the same day.

4. **Neon Cloud Sync & Local-First Offline Mode**:
   - **Zero configuration required to start**: Works instantly offline via LocalStorage persistence.
   - **Neon Serverless Postgres & Neon Auth sync**: Configure `DATABASE_URL`, `NEON_AUTH_BASE_URL`, and `NEON_AUTH_COOKIE_SECRET` in `.env.local` to enable multi-device cloud synchronization via Neon Serverless Postgres (`@neondatabase/serverless`) and Neon Auth (`@neondatabase/auth`).

5. **Progressive Web App (PWA)**:
   - Web App Manifest (`/manifest.json`) and Service Worker (`/sw.js`) for offline caching.
   - Installable on iOS (Safari Add to Home Screen) and Android / Desktop Chrome.
   - Safe-area insets (`env(safe-area-inset-bottom)`), responsive bottom tab navigation, and dark/light/system mode toggles.

---

## Getting Started

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build for Production
```bash
npm run build
npm run start
```

---

## Neon Cloud Sync Setup

1. Link and deploy your Neon project services (`postgres`, `auth`) via `neon init` and `neon deploy`.
2. Ensure `.env.local` contains `DATABASE_URL`, `NEON_AUTH_BASE_URL`, and `NEON_AUTH_COOKIE_SECRET`.
3. Apply the schema in `neon/schema.sql`.
4. Sign in or register in the **Settings** tab to synchronize your tasks with Neon Serverless Postgres.
