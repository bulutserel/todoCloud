/** Shared styles for native inputs/selects matching TextField. */
export const controlClassName = [
  "w-full rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2.5",
  "text-sm text-text placeholder:text-text-secondary",
  "shadow-[var(--shadow-card)] transition-colors duration-150",
  "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20",
].join(" ");
