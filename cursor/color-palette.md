# Color Palette

## Design Philosophy

todoCloud should feel modern, confident, and instantly recognizable.

The application uses a Blue Grotto top header for brand presence and a calm gray workspace (`#E6E3E3`) below, with elevated white surfaces for focused work. Blue Grotto also remains the interaction color for selected controls and focus.

Every color has a semantic meaning. Color should support productivity, never create visual noise.

The design language is inspired by Apple's Human Interface Guidelines, Things 3, and Linear, while maintaining a unique visual identity.

---

# Brand Colors

## Primary

### Blue Grotto

Hex: `#006BD4`

Usage

- Top application header / chrome
- Brand identity
- Active navigation
- Selected controls
- Links
- Focus indicators

---

## Secondary

### Middle Blue

Hex: `#0088DC`

Usage

- Hover states
- Focus rings
- Secondary interactive elements
- Informational UI

---

# Action Colors

## Primary Action

### Orange

Hex: `#FFA500`

Usage

- Add Todo button
- Form submit / Save
- Primary CTA buttons
- Positive create/update actions

Do not use for row-level Edit. Edit uses the Secondary button style so orange stays reserved for creating and saving.

Hover

`#FF8B00`

---

## Destructive Action

### Error Red

Hex: `#EF4444`

Usage

- Delete buttons
- Remove actions
- Destructive confirmations
- Error states

Hover

`#DC2626`

---

# Accent Colors

## Reminder

### Aureolin

Hex: `#FFEE00`

Usage

- Reminder badges
- Due today indicators
- Notification highlights

Rules

- Never use as a button background.
- Never use for large areas.
- Only use for small attention-grabbing elements.

---

## Overdue

### Dark Orange

Hex: `#FF8B00`

Usage

- Overdue badges
- High priority indicators
- Time-sensitive deadlines

---

# Neutral Colors

## App Background

`#E6E3E3`

The default workspace background below the Blue Grotto header.

---

## Surface

`#FFFFFF`

Used for

- Todo cards
- Search box
- Calendar
- Dashboard
- Filter controls
- Empty states
- Forms
- Dialogs
- Modals

---

## Surface Hover

`#F8FAFC`

---

## Border

`#E5E7EB`

---

## Divider

`#CBD5E1`

---

## Primary Text

`#0F3D91`

Used for

- Titles
- Todo names
- Buttons on white surfaces
- Navigation labels

---

## Secondary Text

`#47678F`

Used for

- Descriptions
- Helper text
- Placeholder text
- Metadata

---

## Disabled

`#D1D5DB`

---

# Status Colors

## Success

`#22C55E`

Usage

- Completed tasks
- Success messages

---

## Error

`#EF4444`

Usage

- Validation errors
- Failed operations
- Delete actions

---

## Information

Use Middle Blue (`#0088DC`)

---

# Color Hierarchy

| Role | Color |
|------|-------|
| Header / brand chrome | Blue Grotto |
| Background | Neutral Gray (`#E6E3E3`) |
| Surface | White |
| Primary | Blue Grotto |
| Primary Action | Orange |
| Destructive | Error Red |
| Primary Text | Dark Blue |
| Secondary Text | Slate Blue |
| Reminder | Aureolin |
| Overdue | Dark Orange |
| Success | Green |

---

# Usage Guidelines

## Background

Use Blue Grotto for the top application header.

Use `#E6E3E3` as the main workspace background below the header.

White surfaces should appear elevated using subtle shadows and generous spacing.

---

## Cards

- White background
- 16px border radius
- Soft shadow
- Dark blue text

---

## Buttons

### Primary

Background

Orange

Text

White

Hover

Dark Orange

Used for Add Todo and form submit (Save / Add).

---

### Secondary

White background

Blue border

Dark blue text

Used for Edit and other non-primary actions on white surfaces.

---

### Destructive

Background

Error Red

Text

White

Hover

Darker Red

Row Delete may use ghost styling with error text when a full filled danger button would dominate the card.

---

# Layout

- Brand name appears only in the Blue Grotto header.
- Main content `h1` reflects the active view (`Dashboard`, `Calendar`), not the product name.
- Avoid stacking two brand signals in the first viewport.

---

# Todo Card

Default

- White background
- Dark blue title
- Slate blue description

Completed

- Green check icon
- Slightly muted appearance

Upcoming

- Deadline shown as metadata (no Aureolin badge)

Due Today

- Aureolin **Due today** badge

Reminder

- Aureolin **Reminder** badge when `reminderAt` is set and the todo is incomplete

Overdue

- Dark Orange **Overdue** badge

Edit

- Secondary button (not orange primary)

---

# Search

- White background
- Dark blue text
- Slate blue placeholder
- Blue focus border

---

# Filters

Inactive

- White background
- Dark blue text

Active

- Blue Grotto background
- White text

---

# Shadows

Cards should use subtle shadows instead of heavy borders.

Recommended shadow

0 8px 24px rgba(0,0,0,0.08)

---

# Visual Style

The application should communicate

- Confidence
- Productivity
- Clarity
- Simplicity
- Trust
- Focus

Blue represents the header, brand, and interaction.

Gray represents the workspace.

White represents focused work.

Orange represents action.

Yellow represents reminders.

Red represents destructive actions.

Green represents completion.

Every color should have a clear semantic purpose.

---

# UI Principles

- Minimal
- Clean
- Spacious
- Modern
- Brand-focused
- Accessible
- Responsive
- Calm
- Consistent
- Color communicates meaning, never decoration.
