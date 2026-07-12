"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Todo } from "@/domain/todo";
import { CalendarDayButton } from "@/features/todos/components/calendar-day-button";
import { TodoList } from "@/features/todos/components/todo-list";
import type { TodoFormValues } from "@/features/todos/types";
import {
  addMonths,
  buildMonthGrid,
  createMonth,
  formatMonthTitle,
  getTodosForDay,
  getWeekdayLabels,
  groupTodosByDeadlineDay,
  summarizeDayTodos,
  type CalendarMonth,
} from "@/lib/calendar";
import { toLocalDateKey } from "@/lib/todo-sections";

type TodoCalendarProps = {
  todos: Todo[];
  editingId: string | null;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, values: TodoFormValues) => Promise<boolean>;
  onDelete: (id: string) => void;
};

export function TodoCalendar({
  todos,
  editingId,
  onToggle,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: TodoCalendarProps) {
  const [month, setMonth] = useState<CalendarMonth>(() => createMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(
    () => toLocalDateKey(new Date()),
  );

  const weekdayLabels = useMemo(() => getWeekdayLabels(0), []);
  const grid = useMemo(() => buildMonthGrid(month), [month]);
  const todosByDay = useMemo(() => groupTodosByDeadlineDay(todos), [todos]);
  const selectedTodos = useMemo(
    () => getTodosForDay(todosByDay, selectedDateKey),
    [todosByDay, selectedDateKey],
  );

  const selectedLabel = useMemo(() => {
    const [year, monthPart, day] = selectedDateKey.split("-").map(Number);
    return new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(year, monthPart - 1, day));
  }, [selectedDateKey]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="secondary"
          className="px-3 py-1.5"
          onClick={() => setMonth((current) => addMonths(current, -1))}
          aria-label="Previous month"
        >
          Previous
        </Button>
        <h2 className="text-base font-semibold text-text sm:text-lg">
          {formatMonthTitle(month)}
        </h2>
        <Button
          type="button"
          variant="secondary"
          className="px-3 py-1.5"
          onClick={() => setMonth((current) => addMonths(current, 1))}
          aria-label="Next month"
        >
          Next
        </Button>
      </div>

      <div
        className="overflow-hidden rounded-[var(--radius-lg)] border border-border/60 bg-surface p-2 shadow-[var(--shadow-card)] sm:p-3"
        role="grid"
        aria-label={`Calendar for ${formatMonthTitle(month)}`}
      >
        <div className="mb-2 grid grid-cols-7 gap-1" role="row">
          {weekdayLabels.map((label) => (
            <div
              key={label}
              role="columnheader"
              className="px-1 py-1 text-center text-[10px] font-semibold uppercase tracking-wide text-text-secondary sm:text-xs"
            >
              {label}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {grid.map((day) => {
            const dayTodos = getTodosForDay(todosByDay, day.dateKey);
            const stats = summarizeDayTodos(dayTodos);

            return (
              <CalendarDayButton
                key={day.dateKey}
                day={day}
                todos={dayTodos}
                stats={stats}
                selected={selectedDateKey === day.dateKey}
                onSelect={setSelectedDateKey}
              />
            );
          })}
        </div>
      </div>

      <section aria-labelledby="calendar-day-heading" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3
            id="calendar-day-heading"
            className="text-sm font-medium text-text-secondary"
          >
            {selectedLabel}
          </h3>
          <p className="text-xs text-text-secondary" aria-live="polite">
            {selectedTodos.length}
          </p>
        </div>

        <TodoList
          todos={selectedTodos}
          editingId={editingId}
          emptyTitle="No deadlines this day"
          emptyDescription="Todos with a deadline on this date will appear here."
          listLabel={`Todos for ${selectedLabel}`}
          onToggle={onToggle}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onSaveEdit={onSaveEdit}
          onDelete={onDelete}
        />
      </section>
    </div>
  );
}
