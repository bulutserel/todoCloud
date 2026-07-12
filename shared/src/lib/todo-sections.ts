import type { Todo } from "../domain/todo";
import { compareTodos } from "./todo-logic";

export type TodoSectionId = "today" | "upcoming" | "overdue" | "completed";

export type TodoSections = Record<TodoSectionId, Todo[]>;

export const TODO_SECTION_ORDER: TodoSectionId[] = [
  "today",
  "upcoming",
  "overdue",
  "completed",
];

export const TODO_SECTION_LABELS: Record<TodoSectionId, string> = {
  today: "Today",
  upcoming: "Upcoming",
  overdue: "Overdue",
  completed: "Completed",
};

/** Local calendar date key `YYYY-MM-DD`. */
export function toLocalDateKey(value: Date): string {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Incomplete todo whose deadline falls on the local calendar day of `now` (and is not overdue). */
export function isDueToday(todo: Todo, now: Date = new Date()): boolean {
  return classifyTodoSection(todo, now) === "today";
}

/**
 * Classify a single todo into exactly one dashboard section.
 * Precedence: completed → overdue (past datetime) → today (same local day) → upcoming.
 * Incomplete todos without a deadline are treated as upcoming.
 */
export function classifyTodoSection(
  todo: Todo,
  now: Date = new Date(),
): TodoSectionId {
  if (todo.completed) {
    return "completed";
  }

  if (!todo.deadlineAt) {
    return "upcoming";
  }

  const deadline = new Date(todo.deadlineAt);
  if (Number.isNaN(deadline.getTime())) {
    return "upcoming";
  }

  if (deadline.getTime() < now.getTime()) {
    return "overdue";
  }

  if (toLocalDateKey(deadline) === toLocalDateKey(now)) {
    return "today";
  }

  return "upcoming";
}

/** Single-pass grouping. Each todo appears in exactly one section. */
export function groupTodosBySection(
  todos: Todo[],
  now: Date = new Date(),
): TodoSections {
  const sections: TodoSections = {
    today: [],
    upcoming: [],
    overdue: [],
    completed: [],
  };

  for (const todo of todos) {
    sections[classifyTodoSection(todo, now)].push(todo);
  }

  for (const key of TODO_SECTION_ORDER) {
    sections[key].sort(compareTodos);
  }

  return sections;
}
