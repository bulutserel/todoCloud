# Design System

## Direction

- Minimal, Apple-inspired
- Calm and distraction-free
- Lightweight and fast
- Rounded corners (12–16px)
- Generous whitespace
- Responsive
- Accessible
- Blue Grotto header with a neutral gray workspace and elevated white surfaces

## Layout hierarchy

- Brand lives once in the Blue Grotto header (`todoCloud`).
- The main page `h1` is contextual to the active view (`Dashboard` or `Calendar`), never a second brand mark.
- Primary orange CTA is reserved for creating/saving (Add todo, form submit). Row actions like Edit use secondary; Delete uses ghost/destructive text.

## Color

Follow [cursor/color-palette.md](../cursor/color-palette.md).

- Top header / chrome: Blue Grotto
- Workspace background: Neutral gray (`#E6E3E3`)
- Elevated surfaces (cards, forms, search, calendar): White + soft shadow
- Primary CTA / Add Todo / Save: Orange (hover Dark Orange)
- Edit (row action): Secondary (white surface, blue border)
- Brand / selected filters / focus: Blue Grotto
- Reminder / due today highlights: Aureolin (small badges only)
- Upcoming deadline: Orange
- Overdue / high priority: Dark Orange
- Completed / success: Green
- Validation / delete (destructive): Error red
- Primary text on surfaces: Dark blue; secondary text: Slate blue

## Dark mode

Supported as a product goal; implemented in Phase 2 once dark tokens are defined.
Structure CSS variables now so light values can be swapped later.

## Components

Compose small reusable UI primitives (`Button`, `TextField`, `Checkbox`, `Badge`) with feature-specific todo components.
Prefer soft shadows on white surfaces over heavy borders.

### Todo card badges

- **Due today** → Aureolin (`highlight`)
- **Reminder** → Aureolin (`highlight`) when a reminder is set and the todo is incomplete
- **Overdue** → Dark Orange (`critical`)
- **Priority** → warning/critical/neutral by level
