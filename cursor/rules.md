# Cursor Rules

Read every document under `/docs` before implementing features.

Never generate code without following [docs/07-architecture.md](../docs/07-architecture.md).

## Version 1 constraints

- Do not introduce backend code.
- Do not introduce authentication.
- Store everything inside IndexedDB (Dexie).
- Follow Feature First Architecture.
- Features must use `TodoRepository`; do not import Dexie from UI components.

## Engineering

- Keep components reusable.
- Keep files under 250 lines if possible.
- Prefer composition over extra abstraction layers.
- Always explain what changed.
- Always ask before installing large dependencies.
- Write production-ready code.

## Terminology

- Entity name: **todo**
- Body field: **description** (not note)
