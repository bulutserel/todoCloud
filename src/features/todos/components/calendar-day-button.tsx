"use client";

import type { Todo } from "@/domain/todo";
import type { CalendarDayCell, DayTodoStats } from "@/lib/calendar";

type CalendarDayButtonProps = {
  day: CalendarDayCell;
  todos: Todo[];
  stats: DayTodoStats;
  selected: boolean;
  onSelect: (dateKey: string) => void;
};

export function CalendarDayButton({
  day,
  todos,
  stats,
  selected,
  onSelect,
}: CalendarDayButtonProps) {
  const label = [
    day.dateKey,
    stats.total > 0 ? `${stats.total} todos` : "No todos",
    day.isToday ? "Today" : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <button
      type="button"
      onClick={() => onSelect(day.dateKey)}
      aria-label={label}
      aria-current={day.isToday ? "date" : undefined}
      aria-pressed={selected}
      className={[
        "flex min-h-16 flex-col gap-1 rounded-[var(--radius-md)] border p-1.5 text-left transition-colors duration-150 sm:min-h-20 sm:p-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        day.inCurrentMonth
          ? "bg-surface"
          : "bg-surface-hover text-text-secondary",
        selected ? "ring-2 ring-primary ring-offset-1" : "",
        stats.overdue > 0
          ? "border-critical"
          : day.isToday
            ? "border-primary"
            : "border-border",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        className={[
          "text-xs font-semibold sm:text-sm",
          day.isToday ? "text-primary" : "text-text",
          !day.inCurrentMonth ? "text-text-secondary" : "",
        ].join(" ")}
      >
        {day.dayOfMonth}
      </span>

      {stats.total > 0 ? (
        <div className="mt-auto flex flex-col gap-1">
          <span className="inline-flex w-fit rounded-full bg-surface-hover px-1.5 py-0.5 text-[10px] font-medium text-text-secondary sm:text-xs">
            {stats.total}
          </span>
          <div className="flex flex-wrap gap-0.5" aria-hidden="true">
            {stats.overdue > 0 ? (
              <span className="size-1.5 rounded-full bg-critical" />
            ) : null}
            {stats.active > 0 ? (
              <span className="size-1.5 rounded-full bg-primary" />
            ) : null}
            {stats.completed > 0 ? (
              <span className="size-1.5 rounded-full bg-success" />
            ) : null}
          </div>
        </div>
      ) : null}

      <span className="sr-only">
        {todos.map((todo) => todo.title).join(", ")}
      </span>
    </button>
  );
}
