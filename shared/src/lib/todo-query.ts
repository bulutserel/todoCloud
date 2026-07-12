import type { Priority, Todo } from "../domain/todo";
import { classifyTodoSection, type TodoSectionId } from "./todo-sections";

export type StatusFilter =
  | "all"
  | "active"
  | "completed"
  | "overdue"
  | "today"
  | "upcoming";

export type PriorityFilter = "all" | Priority;

export type TodoQuery = {
  search: string;
  status: StatusFilter;
  priority: PriorityFilter;
};

export const DEFAULT_TODO_QUERY: TodoQuery = {
  search: "",
  status: "all",
  priority: "all",
};

export const STATUS_FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
  { value: "overdue", label: "Overdue" },
  { value: "today", label: "Today" },
  { value: "upcoming", label: "Upcoming" },
];

export const PRIORITY_FILTER_OPTIONS: {
  value: PriorityFilter;
  label: string;
}[] = [
  { value: "all", label: "All priorities" },
  { value: "none", label: "None" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export function matchesSearch(todo: Todo, search: string): boolean {
  const needle = search.trim().toLowerCase();
  if (!needle) {
    return true;
  }

  const title = todo.title.toLowerCase();
  const description = (todo.description ?? "").toLowerCase();
  return title.includes(needle) || description.includes(needle);
}

export function matchesStatus(
  todo: Todo,
  status: StatusFilter,
  now: Date = new Date(),
): boolean {
  switch (status) {
    case "all":
      return true;
    case "active":
      return !todo.completed;
    case "completed":
      return todo.completed;
    case "overdue":
    case "today":
    case "upcoming":
      return classifyTodoSection(todo, now) === status;
    default:
      return true;
  }
}

export function matchesPriority(
  todo: Todo,
  priority: PriorityFilter,
): boolean {
  if (priority === "all") {
    return true;
  }

  return todo.priority === priority;
}

/** Apply search + status + priority in one pass. */
export function filterTodos(
  todos: Todo[],
  query: TodoQuery,
  now: Date = new Date(),
): Todo[] {
  return todos.filter(
    (todo) =>
      matchesSearch(todo, query.search) &&
      matchesStatus(todo, query.status, now) &&
      matchesPriority(todo, query.priority),
  );
}

/** Which dashboard sections to show for the current status filter. */
export function visibleSectionsForStatus(
  status: StatusFilter,
): TodoSectionId[] {
  if (
    status === "today" ||
    status === "upcoming" ||
    status === "overdue" ||
    status === "completed"
  ) {
    return [status];
  }

  return ["today", "upcoming", "overdue", "completed"];
}
