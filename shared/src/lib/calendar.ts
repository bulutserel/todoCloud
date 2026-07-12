import type { Todo } from "../domain/todo";
import { isOverdue } from "./dates";
import { compareTodos } from "./todo-logic";
import { toLocalDateKey } from "./todo-sections";

export type CalendarMonth = {
  year: number;
  /** 0–11 */
  monthIndex: number;
};

export type CalendarDayCell = {
  dateKey: string;
  dayOfMonth: number;
  inCurrentMonth: boolean;
  isToday: boolean;
};

export type DayTodoStats = {
  total: number;
  overdue: number;
  completed: number;
  active: number;
};

const WEEKDAY_LABELS_SUNDAY_START = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function getWeekdayLabels(weekStartsOn: 0 | 1 = 0): string[] {
  if (weekStartsOn === 0) {
    return WEEKDAY_LABELS_SUNDAY_START;
  }

  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
}

export function createMonth(date: Date = new Date()): CalendarMonth {
  return {
    year: date.getFullYear(),
    monthIndex: date.getMonth(),
  };
}

export function addMonths(month: CalendarMonth, delta: number): CalendarMonth {
  const cursor = new Date(month.year, month.monthIndex + delta, 1);
  return {
    year: cursor.getFullYear(),
    monthIndex: cursor.getMonth(),
  };
}

/** Days in month — correct for leap years via Date overflow. */
export function daysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function formatMonthTitle(month: CalendarMonth): string {
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    year: "numeric",
  }).format(new Date(month.year, month.monthIndex, 1));
}

/**
 * Build a Sunday-start (default) month grid including leading/trailing days.
 * Always returns complete weeks (length divisible by 7).
 */
export function buildMonthGrid(
  month: CalendarMonth,
  today: Date = new Date(),
  weekStartsOn: 0 | 1 = 0,
): CalendarDayCell[] {
  const firstOfMonth = new Date(month.year, month.monthIndex, 1);
  const firstWeekday = firstOfMonth.getDay();
  const lead = (firstWeekday - weekStartsOn + 7) % 7;
  const totalDays = daysInMonth(month.year, month.monthIndex);
  const todayKey = toLocalDateKey(today);

  const cells: CalendarDayCell[] = [];
  const gridStart = new Date(month.year, month.monthIndex, 1 - lead);

  const totalCells = Math.ceil((lead + totalDays) / 7) * 7;

  for (let index = 0; index < totalCells; index += 1) {
    const date = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + index,
    );
    const dateKey = toLocalDateKey(date);

    cells.push({
      dateKey,
      dayOfMonth: date.getDate(),
      inCurrentMonth: date.getMonth() === month.monthIndex,
      isToday: dateKey === todayKey,
    });
  }

  return cells;
}

/** Group todos that have a deadline by local calendar day. */
export function groupTodosByDeadlineDay(todos: Todo[]): Map<string, Todo[]> {
  const map = new Map<string, Todo[]>();

  for (const todo of todos) {
    if (!todo.deadlineAt) {
      continue;
    }

    const deadline = new Date(todo.deadlineAt);
    if (Number.isNaN(deadline.getTime())) {
      continue;
    }

    const key = toLocalDateKey(deadline);
    const bucket = map.get(key);
    if (bucket) {
      bucket.push(todo);
    } else {
      map.set(key, [todo]);
    }
  }

  for (const [, list] of map) {
    list.sort(compareTodos);
  }

  return map;
}

export function getTodosForDay(
  byDay: Map<string, Todo[]>,
  dateKey: string,
): Todo[] {
  return byDay.get(dateKey) ?? [];
}

export function summarizeDayTodos(
  todos: Todo[],
  now: Date = new Date(),
): DayTodoStats {
  let overdue = 0;
  let completed = 0;
  let active = 0;

  for (const todo of todos) {
    if (todo.completed) {
      completed += 1;
    } else if (isOverdue(todo.deadlineAt, todo.completed, now)) {
      overdue += 1;
    } else {
      active += 1;
    }
  }

  return {
    total: todos.length,
    overdue,
    completed,
    active,
  };
}
