# Tech Stack Decisions

| Tool / Package | Why we chose it |
| :--- | :--- |
| **Yjs (`yjs@13.6.33`)** | Handles conflict-free merging (CRDT), out-of-order updates, and duplicate messages automatically with no central lock needed. |
| **CodeMirror 6 (`codemirror`, `y-codemirror.next`)** | Lightweight, fast editor that runs smoothly on older hardware and has an official Yjs binding (`yCollab`). |
| **Vite** | Fast local dev server with instant ES module reloads and zero heavy build configuration. |
| **y-websocket (`y-websocket@2.0.4` server)** | Simple WebSocket relay compatible with `yjs@13`. Avoided `@y/websocket-server` due to an internal `yjs` / `@y/y` version mismatch causing `readSyncStep2` crashes. |
| **Quill (`quill`, `quill-cursors`, `y-quill`)** | Faster v1 rich-text setup with fewer packages on an HDD than TipTap; trade-off is extra Blot work for custom Notion-style embeds later. |
