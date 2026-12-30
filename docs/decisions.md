# CoFolio — Architecture & Design Decisions

## 1. Product Identity
- **Decision:** Rebranded from "Runbook Editor" to **CoFolio**.
- **Why:** Better fits the target audience—authors, ghostwriters, co-authors, and editors working on books, chapters, and long-form manuscripts.

## 2. Frontend Stack (`web/`)
- **Decision:** React + Vite (`web/`) with `react-router-dom`, Tailwind CSS v4, Framer Motion, and Lucide icons.
- **Why:** Fast dev server and builds, clean component structure (`src/components`, `src/pages`, `src/lib`), predictable utility-first styling without hunting across CSS files, and smooth UI animations for the landing page and writing studio.

## 3. Typography & Visual Direction
- **Decision:** **Fraunces** (serif display & manuscript headings) paired with **DM Sans** (clean UI/body), on a warm paper-like background (`#f8f6f1`).
- **Why:** Avoids generic system/template aesthetics and gives CoFolio an editorial, publishing-studio feel suited for long-form writing.

## 4. Auth, Database & Security (Supabase)
- **Decision:** Use **Supabase** (Postgres + Auth) with the new **publishable key** (`sb_publishable_...`) in `web/.env.local` and **Row Level Security (RLS)** enabled on all tables.
- **Why:** Supabase is retiring legacy `anon`/`service_role` keys in early 2027. The publishable key is safe in the browser *only* because RLS enforces ownership (`auth.uid() = owner_id`) at the database level. Secret keys (`sb_secret_...`) are never stored in the frontend.

## 5. Real-Time Collaborative Editing
- **Decision:** **Quill** + `quill-cursors` + `y-quill` synced via **Yjs** and a Node **`y-websocket@2.0.4`** server (port `1234`, planned deploy on Render).
- **Why:** Proven in the local `demo/` spike. Yjs provides conflict-free merging (CRDT) and live presence/cursor awareness without building operational transforms from scratch.

## 6. Routing & Access Model
- **Decision:** Client-side routes via `react-router-dom` (`/`, `/login`, `/signup`, `/app`, `/doc/:id`), with `/app` and `/doc/:id` gated behind a Supabase auth guard.
- **Why:** Keeps unpublished manuscripts private behind accounts instead of exposing open links.
