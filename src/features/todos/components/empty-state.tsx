type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div
      className="flex flex-col items-start gap-2 rounded-[var(--radius-lg)] border border-dashed border-border/80 bg-surface px-5 py-8 shadow-[var(--shadow-card)]"
      role="status"
    >
      <p className="text-base font-medium text-text">{title}</p>
      <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}
