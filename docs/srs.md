# CoFolio — Software Requirements Specification (SRS)

## 1. Overview
**CoFolio** is a calm, real-time collaborative writing studio for authors, ghostwriters, co-authors, and editors. It combines clean editorial typography, conflict-free live editing, and protected manuscript storage.

## 2. System Architecture
- **Frontend (`web/`):** React + Vite, Tailwind CSS v4, Framer Motion, Lucide icons, `react-router-dom`.
- **Auth & Database:** Supabase Auth (email/password) and Postgres (`public.folios` with RLS).
- **Real-Time Sync Server:** Node + `y-websocket@2.0.4` (port `1234`; Render deployment target).
- **Editor Engine:** Quill + `quill-cursors` + `y-quill` (validated in `demo/`).

## 3. Functional Requirements — v1 (MVP)
- **Landing Page (`/`):** Animated hero, manuscript preview card, feature highlights, and links to Sign in / Get started.
- **Authentication (`/login`, `/signup`):**
  - Account registration and email/password sign-in via Supabase Auth.
  - Persistent sessions and real-time auth state tracking (`onAuthStateChange`).
  - Route guards redirecting unauthenticated users away from `/app` and `/doc/:id`.
- **Dashboard (`/app`):**
  - List folios owned by the signed-in user.
  - Create, rename, open, and delete folios.
- **Collaborative Editor (`/doc/:id`):**
  - Rich-text editing with Quill + Yjs real-time sync.
  - Live colored cursors, online user pills, and connection status badge.
  - Document room scoped by folio `id`.

## 4. Non-Functional Requirements
- **Security:**
  - Row Level Security (RLS) enabled on `public.folios` (`auth.uid() = owner_id`).
  - Secrets and `.env.local` excluded from Git.
  - Only browser-safe publishable keys (`sb_publishable_...`) used in `web/`.
- **Performance & UX:**
  - Responsive layout across desktop and mobile.
  - Editorial typography (`Fraunces` + `DM Sans`) on a low-glare warm canvas (`#f8f6f1`).

## 5. Planned — v2 (Post-MVP)
- Collaborator invites and shared folio permissions (beyond owner-only RLS).
- Manuscript image uploads (Notion-style visuals backed by Supabase Storage).
- Export to PDF / DOCX / Markdown.
- Chapter organization and revision history snapshots.
