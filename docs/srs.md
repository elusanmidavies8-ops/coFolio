# Collaborative Writing Editor — SRS (Draft v1)

## 1. Product Vision & Purpose
A real-time collaborative rich-text writing application for ghostwriters, authors, co-authors, and anyone creating visually appealing novels, books, or documents. It focuses on calm typography, distraction-free editing, Notion-style image placement, and conflict-free co-editing without losing drafts.

## 2. Users & Release Plan
- **Version 1 Users (Active Scope):** Co-authors and writers collaborating on shared drafts with equal editing access (no login or role enforcement yet).
- **Version 2+ Users (Deferred):** Accounts/authentication, role-based access (owner, editor, viewer, admin), comment/suggestion threads, saved version history, audit logs, and Word/PDF export.

## 3. Assumptions, Privacy & Known Limitations
- **No Authentication in v1:** Because accounts are deferred to Version 2, anyone with access to a document link can view and edit it. Do not store private manuscripts requiring access control, credentials, or secrets in v1.
- **Persistence Boundary:** Local browser persistence protects against server restarts and refreshes in v1; centralized server/database storage is required before multi-device long-term guarantees.

## 4. Functional Requirements (v1)

### FR-1 — Simultaneous Co-Editing & Merge
- **Priority:** Must
- **Requirement:** When two or more users edit the same document at the same time, no edit shall be lost, and all connected users shall converge on the same final content.
- **Acceptance Check:** *Given* two users in the same document, *when* both insert text on different sections simultaneously, *then* both browsers show identical content containing all insertions within TBD seconds.

### FR-2 — Offline Editing & Reconnect Merge
- **Priority:** Must
- **Requirement:** When a user edits while offline and reconnects, local edits shall merge with remote edits without overwriting or duplicating text.
- **Acceptance Check:** *Given* two browsers offline with different edits to the same document, *when* both reconnect, *then* both show identical content with no duplicated text.

### FR-3 — Named Documents & Validation
- **Priority:** Must
- **Requirement:** Users shall be able to open a named document via link, defaulting to `general` when omitted. Names outside `a-z`, `0-9`, `-` (length 1–64) shall fall back to `general`.
- **Acceptance Check:** *Given* a link with `../bad!`, *when* the page loads, *then* the app opens `general`.

### FR-4 — Connection Status Indicator
- **Priority:** Must
- **Requirement:** The interface shall display whether the user is `Connected`, `Connecting`, or `Offline`.
- **Acceptance Check:** *Given* a connected session, *when* the sync server stops, *then* the indicator leaves `Connected`.

### FR-5 — Live Presence & Cursors
- **Priority:** Must
- **Requirement:** Connected users shall have a display name (duplicate names allowed in v1) and color, with remote cursors and labels visible while connected and removed on disconnect.
- **Acceptance Check:** *Given* User A and User B in a document, *when* User A closes their tab, *then* User A's cursor disappears from User B's view.

### FR-6 — Online Collaborators List
- **Priority:** Should
- **Requirement:** The header shall list currently connected users with their display name and color.
- **Acceptance Check:** *Given* two connected users, *when* both are active, *then* both names appear in the list.

### FR-7 — Rich-Text Formatting & Images
- **Priority:** Must
- **Requirement:** Users shall be able to format headings, bold, italic, lists, and insert images inside the document.
- **Acceptance Check:** *Given* an open document, *when* a user applies heading/bold formatting and inserts an image, *then* the formatting and image render for connected peers.

### FR-8 — Local Autosave
- **Priority:** Must
- **Requirement:** Document edits shall persist locally in the browser so refreshes and sync-server restarts do not wipe the draft.
- **Acceptance Check:** *Given* edited text and a restarted sync server, *when* the user reloads, *then* the text remains.

## 5. Non-Functional Requirements (TBD)
- **Max concurrent editors per document:** TBD
- **Max document size:** TBD
- **Sync latency target:** TBD
- **Supported desktop browsers:** TBD (currently testing Edge and Firefox)
