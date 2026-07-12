# Coding Rules

## Language

- Always use TypeScript.
- Never use `any`.
- Prefer `async` / `await`.

## Structure

- Follow Feature First Architecture ([07-architecture.md](07-architecture.md)).
- Keep files small (under 250 lines when practical).
- One component, one responsibility.
- Use reusable shared UI under `components/ui`.
- Features talk to storage only through `TodoRepository`.

## React

- Prefer Server Components for static shells.
- Use Client Components only when needed (state, events, IndexedDB, notifications).
- No global state library in Phase 1.

## Data & forms

- Store everything in IndexedDB via Dexie.
- Validate forms before create/update.
- Use `| null` for optional persisted fields.

## Product constraints (Version 1)

- Do not introduce backend code.
- Do not introduce authentication.
- Do not add large dependencies without asking.

## Quality

- Write production-ready code.
- Explain what changed after each meaningful edit.
