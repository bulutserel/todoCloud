# Features

## Todo (Phase 1)

| Field | Required | Notes |
| ----- | -------- | ----- |
| `title` | yes | Short label |
| `description` | no | Longer text body |
| `completed` | yes | Default `false` |
| `deadlineAt` | no | Absolute ISO datetime |
| `reminderAt` | no | Absolute ISO datetime; must be ≤ `deadlineAt` when both set |
| `priority` | yes | `none` \| `low` \| `medium` \| `high` (default `none`) |

System fields: `id`, `createdAt`, `updatedAt` (see data model).

## Deferred

| Feature | Phase |
| ------- | ----- |
| Browser notifications for reminders | Phase 1 (M5) — while app is open |
| Tags | Phase 2+ |
| Filtering / search | Phase 2 |
| Dark mode / settings | Phase 2 |
| Closed-tab reminders (service worker) | Later |
| Backend / auth / sync | Phase 4 |
