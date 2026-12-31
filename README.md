# CoFolio

A calm, real-time collaborative writing studio for authors, ghostwriters, co-authors, and editors.

CoFolio pairs clean editorial typography with conflict-free live editing and protected manuscript storage so collaborators can write books and chapters together without emailing drafts back and forth.

## Tech Stack

- **Frontend (`web/`):** React, Vite, `react-router-dom`, Tailwind CSS v4, Framer Motion, Lucide icons
- **Typography:** Fraunces (display / manuscript) & DM Sans (UI / body) on a warm paper canvas (`#f8f6f1`)
- **Auth & Database:** Supabase (Postgres + Auth with Row Level Security)
- **Real-Time Sync:** Node + `y-websocket@2.0.4` (port `1234`, planned deployment on Render)
- **Editor Engine:** Quill + `quill-cursors` + `y-quill` (validated in `demo/`)

## Project Structure

```text
runbook-editor/
├── web/                # Main CoFolio React + Vite application
│   └── src/
│       ├── components/ # Reusable UI components and route guards
│       ├── lib/        # Supabase client configuration
│       └── pages/      # Landing, auth, dashboard, and editor views
├── demo/               # Early proof-of-concept for Quill + Yjs + WebSocket sync
└── docs/               # SRS (srs.md) and architecture decisions (decisions.md)