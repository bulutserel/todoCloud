# Architecture

## Principles

- Keep it simple (KISS)
- Feature-first modules
- Prefer composition over extra layers
- One repository port so IndexedDB can later be swapped for an API / PostgreSQL
- No backend or authentication in Version 1

## Layers

```text
UI (components)
  → Feature hooks
    → TodoRepository (port)
      → Dexie implementation
        → IndexedDB
```

## Shared package

`shared/` holds the Todo domain, `TodoRepository` port, date helpers, and create/update entity logic.
The web app and Chrome extension both depend on it so business rules are not duplicated.

## Folder structure (web)

```text
src/
  app/                         # Next.js routes (thin shells)
  components/ui/               # Shared presentational primitives
  features/todos/
    components/                # Todo-specific UI
    hooks/                     # e.g. useTodos
  domain/
    todo.ts                    # Re-exports shared Todo types
  storage/
    todo-repository.ts         # Re-exports shared port
    db.ts                      # Dexie schema
    dexie-todo-repository.ts   # IndexedDB adapter
  lib/                         # Re-exports + web-only helpers (notifications)
  reminders/                   # In-tab ReminderService (web only)
```

## Chrome extension

```text
extension/
  public/manifest.json
  src/
    popup/                     # Popup UI
    storage/chrome-todo-repository.ts  # chrome.storage.local adapter
  dist/                        # Load unpacked in Chrome
```

Extension storage is isolated from the web app. Same `TodoRepository` port enables a future sync adapter.

## Rules

- Features never import Dexie directly; they use `TodoRepository`.
- No separate `services/` use-case folder in Phase 1; hooks call the repository.
- Persist the domain `Todo` shape as-is (no mapper layer unless shapes diverge).
- Server Components for layout shells; Client Components for IndexedDB UI.
- Load todos in the hook and refresh after successful mutations.

## Future migration (Phase 4)

Add an `ApiTodoRepository` that implements the same `TodoRepository` port.
Do not introduce backend code until product rules are updated.

## Reminders (Phase 1)

`ReminderService` owns all timers. UI calls `sync(todos)` when the list changes and renders in-app toasts only as a fallback. No Service Worker / Push in V1.
