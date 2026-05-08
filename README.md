# LaunchTrack

A startup listing management platform that helps founders track every directory they've submitted to and build a "Featured On" badge wall for their website.

## Features

- **Directory Tracker** — Browse 30+ pre-loaded startup directories. Track submission status (Not Submitted → Pending → Submitted → Listed / Rejected) with a progress bar, search, category filter, and grid/list view.
- **Badge Wall Manager** — Collect badges from directories where you've been listed. Features include:
  - **Live Preview** — See exactly how your badge wall embed will look on your website in real-time
  - **Hide/Unhide Badges** — Control which badges appear on your public wall with visibility toggles
  - **Drag-and-Drop Reordering** — Arrange badges in any order you prefer
  - **Wall Layout Styles** — Choose from Grid, List, Compact, or Masonry layouts
  - **Header Styles** — Pick from Simple, Gradient, Minimal, or Bold "Featured On" heading styles
  - **One-Click Embed** — Copy a script tag that renders your customized badge wall anywhere
- **Auth** — Email OTP (no passwords). Sign in with your email and a 6-digit magic code.

## Stack

| Layer    | Tech                        |
|----------|-----------------------------|
| Frontend | React 18, Vite, Tailwind, shadcn/ui, React Query |
| Backend  | Bun, Hono, Prisma (SQLite)  |
| Auth     | Better Auth (Email OTP)     |

## Routes

| Path          | Description                  | Auth  |
|---------------|------------------------------|-------|
| `/login`      | Email entry                  | Guest |
| `/verify-otp` | OTP verification             | Guest |
| `/dashboard`  | Directory tracker            | ✅    |
| `/badge-wall` | Badge wall manager           | ✅    |

## API

| Method | Path                             | Description                          |
|--------|----------------------------------|--------------------------------------|
| GET    | `/api/directories`               | All directories + user status        |
| PATCH  | `/api/directories/:id/status`    | Update submission status             |
| GET    | `/api/badges`                    | User's badges (includes isHidden)    |
| POST   | `/api/badges`                    | Create badge                         |
| PUT    | `/api/badges/:id`                | Update badge (name, urls, isHidden)  |
| DELETE | `/api/badges/:id`                | Delete badge                         |
| PUT    | `/api/badges/reorder`            | Batch update badge display order     |
| GET    | `/api/badges/style`              | Get badge wall style preferences     |
| PUT    | `/api/badges/style`              | Update wall & header style           |
| GET    | `/api/badges/public/:userId`     | Public badges (excludes hidden)      |
| GET    | `/api/badges/widget/:userId`     | Embeddable JS widget script          |

## Status values

`not_submitted` → `pending` → `submitted` → `listed` | `rejected`

## Seeded directories (30+)

Product Hunt, BetaList, Hacker News, Indie Hackers, G2, Capterra, AlternativeTo, SaaSHub, Futurepedia, There's An AI For That, Toolify, Crunchbase, AngelList/Wellfound, AppSumo, Startup Stash, Uneed, Peerlist, DevHunt, StackShare, and more.
