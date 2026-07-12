# todoCloud

A lightweight, local-first todo app. Fast, minimal, and distraction-free — your data stays in the browser.

**Version 1** has no backend, no accounts, and no cloud sync.

## Features

- Create, edit, delete, and complete todos
- Optional description, deadline, reminder, and priority
- Productivity dashboard: Today, Upcoming, Overdue, Completed
- Monthly calendar view by deadline
- Instant search (title & description) with status and priority filters
- Overdue visual indicators
- Browser notifications while the app is open (with in-app toast fallback)
- Chrome extension popup for quick access
- Fully offline after first load (IndexedDB via Dexie)

## Tech stack

| Layer | Choice |
| ----- | ------ |
| Framework | Next.js (App Router) + React |
| Language | TypeScript |
| Styling | Tailwind CSS + design tokens |
| Storage | IndexedDB via Dexie.js |
| Notifications | Browser Notification API |
| Deploy target | Vercel + GitHub |

## Architecture

```text
UI → feature hooks → TodoRepository → Dexie → IndexedDB
                 ↘ ReminderService (timers; no UI timers)
```

Product docs: [`docs/`](docs/). Design tokens & agent rules: [`cursor/`](cursor/).

## How to run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |

## Chrome extension

```bash
cd extension
npm install
npm run build
```

Load `extension/dist` as an unpacked extension in Chrome (`chrome://extensions` → Developer mode). See [`extension/README.md`](extension/README.md).

## Status

**Shipped:** Phase 1 MVP (CRUD, deadline/reminder/priority, in-tab notifications), productivity dashboard, search + filters, monthly calendar, Chrome extension, shared domain package.

**Possible next:** Dark mode, settings, statistics. Backend / auth / cloud sync only if product rules are updated first.

## License

Private project — all rights reserved unless otherwise stated.
