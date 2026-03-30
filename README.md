# AgRoots

A community platform for farmers and ranchers — connecting agricultural producers to share knowledge, trade equipment, coordinate events, and grow together.

---

## What it does

AgRoots gives agricultural communities a dedicated space to do what they already do in scattered group chats and Facebook groups, but better:

- **Feed** — Post updates, ask questions, and share expertise with your network
- **Groups** — Join topic-focused communities (crop types, regions, practices)
- **Marketplace** — Buy and sell equipment, livestock, seed, and supplies
- **Events** — Discover and promote auctions, field days, and local meetups
- **Profiles** — Showcase your operation and build credibility in the community
- **Messages** — Direct conversations with other producers

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.2.4 (App Router) |
| UI | React 19 |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Runtime | Node.js 20+ |

---

## Project structure

```
AgRoots/
├── app/                        # Next.js App Router pages
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── events/page.tsx
│   ├── feed/page.tsx
│   ├── groups/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── marketplace/page.tsx
│   ├── messages/page.tsx
│   ├── profile/[username]/page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── EventCard.tsx
│   ├── GroupCard.tsx
│   ├── ListingCard.tsx
│   └── PostCard.tsx
└── lib/
    └── mock-data.ts            # Static mock data (no backend required)
```

---

## Getting started

### Prerequisites

- Node.js 20 or later
- npm 10 or later

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

The app runs at [http://localhost:3001](http://localhost:3001) (port 3001 — change in `package.json` if needed).

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — hero, platform stats, post previews, testimonials |
| `/feed` | Main feed with post composer and sidebars |
| `/groups` | Browse and search groups by category |
| `/groups/[slug]` | Group detail — posts, members, about |
| `/marketplace` | Equipment and supply listings with filters |
| `/events` | Upcoming events grid with featured event |
| `/profile/[username]` | User profile — posts, stats, operation details |
| `/messages` | Direct messaging UI |
| `/login` | Sign in |
| `/signup` | Create account |

---

## Data layer

All data is currently served from `lib/mock-data.ts` — no backend or database is required to run the app. This keeps the frontend fully self-contained while the API layer is in development.

Mock exports:
- `MOCK_USERS` — producer profiles
- `MOCK_POSTS` — feed and group posts
- `MOCK_GROUPS` — community groups
- `MOCK_LISTINGS` — marketplace listings
- `MOCK_EVENTS` — upcoming events
- `MOCK_MESSAGES` — conversation threads

When the backend is ready, swap these imports for real API calls — the component interfaces will not need to change.

---

## Notes

- Tailwind v4 uses `@import "tailwindcss"` in `globals.css` — there is no `tailwind.config.js`
- Dynamic route params (`[slug]`, `[username]`) are Promises in Next.js 16 — always `await params`
- The App Router is used exclusively — no `pages/` directory
