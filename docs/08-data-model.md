# Data Model

## Todo

Stored in IndexedDB (`todoCloud` database, `todos` table) via Dexie.

| Field | Type | Notes |
| ----- | ---- | ----- |
| `id` | `string` | UUID, app-generated |
| `title` | `string` | Required |
| `description` | `string \| null` | Optional body |
| `completed` | `boolean` | Default `false` |
| `deadlineAt` | `string \| null` | Optional ISO-8601 datetime (UTC) |
| `reminderAt` | `string \| null` | Optional ISO-8601 datetime (UTC) |
| `reminderFiredAt` | `string \| null` | Set when reminder was delivered; cleared if `reminderAt` changes |
| `priority` | `'none' \| 'low' \| 'medium' \| 'high'` | Default `'none'` |
| `createdAt` | `string` | ISO-8601 datetime |
| `updatedAt` | `string` | ISO-8601 datetime |

## Rules

- `reminderAt` must be on or before `deadlineAt` when both are set.
- Incomplete todos with `deadlineAt` in the past are **overdue** (UI only).
- Reminders fire at most once until `reminderAt` is changed (tracked via `reminderFiredAt`).

## Indexes (Dexie)

`id` (primary), `completed`, `deadlineAt`, `reminderAt`, `createdAt`, `priority`

- Schema version `2` migrates legacy `deadline` / `reminder` → `deadlineAt` / `reminderAt`.
- Schema version `3` adds `reminderFiredAt`.

## Not in Phase 1 schema

- `tags` (deferred)
- `userId` (added when auth exists)

## Naming

Use `description` (never `note`).
Use **todo** (never **task** as the entity name).
Use `deadlineAt` / `reminderAt` (never `deadline` / `reminder`).
