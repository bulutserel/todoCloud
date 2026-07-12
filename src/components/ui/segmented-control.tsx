"use client";

type SegmentOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  "aria-label": string;
  className?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  "aria-label": ariaLabel,
  className = "",
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={[
        "inline-flex max-w-full flex-wrap gap-0.5 rounded-[var(--radius-md)] border border-border bg-surface p-0.5 shadow-[var(--shadow-card)]",
        className,
      ].join(" ")}
    >
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={[
              "rounded-[calc(var(--radius-md)-2px)] px-2.5 py-1.5 text-sm font-medium transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              selected
                ? "bg-primary text-white"
                : "bg-surface text-text hover:bg-surface-hover",
            ].join(" ")}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
