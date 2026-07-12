import type {
  CreateTodoInput,
  Todo,
  UpdateTodoInput,
} from "../domain/todo";
import { assertReminderNotAfterDeadline } from "./dates";
import { AppError } from "./errors";
import { createId } from "./id";

function normalizeTitle(title: string): string {
  return title.trim();
}

function nowIso(): string {
  return new Date().toISOString();
}

export function compareTodos(a: Todo, b: Todo): number {
  if (a.completed !== b.completed) {
    return a.completed ? 1 : -1;
  }

  if (a.deadlineAt && b.deadlineAt) {
    const byDeadline = a.deadlineAt.localeCompare(b.deadlineAt);
    if (byDeadline !== 0) {
      return byDeadline;
    }
  } else if (a.deadlineAt || b.deadlineAt) {
    return a.deadlineAt ? -1 : 1;
  }

  return b.createdAt.localeCompare(a.createdAt);
}

export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort(compareTodos);
}

export function createTodoEntity(input: CreateTodoInput): Todo {
  const title = normalizeTitle(input.title);

  if (!title) {
    throw new AppError("VALIDATION", "Title is required.");
  }

  const deadlineAt = input.deadlineAt ?? null;
  const reminderAt = input.reminderAt ?? null;
  assertReminderNotAfterDeadline(reminderAt, deadlineAt);

  const timestamp = nowIso();

  return {
    id: createId(),
    title,
    description: input.description ?? null,
    completed: false,
    deadlineAt,
    reminderAt,
    reminderFiredAt: null,
    priority: input.priority ?? "none",
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function updateTodoEntity(
  existing: Todo,
  patch: UpdateTodoInput,
): Todo {
  if (patch.title !== undefined) {
    const title = normalizeTitle(patch.title);
    if (!title) {
      throw new AppError("VALIDATION", "Title is required.");
    }
  }

  const deadlineAt =
    patch.deadlineAt !== undefined ? patch.deadlineAt : existing.deadlineAt;
  const reminderAt =
    patch.reminderAt !== undefined ? patch.reminderAt : existing.reminderAt;
  assertReminderNotAfterDeadline(reminderAt, deadlineAt);

  const reminderAtChanged =
    patch.reminderAt !== undefined &&
    patch.reminderAt !== existing.reminderAt;

  const reminderFiredAt =
    patch.reminderFiredAt !== undefined
      ? patch.reminderFiredAt
      : reminderAtChanged
        ? null
        : existing.reminderFiredAt;

  return {
    ...existing,
    title:
      patch.title !== undefined
        ? normalizeTitle(patch.title)
        : existing.title,
    description:
      patch.description !== undefined
        ? patch.description
        : existing.description,
    completed:
      patch.completed !== undefined ? patch.completed : existing.completed,
    deadlineAt,
    reminderAt,
    reminderFiredAt,
    priority: patch.priority !== undefined ? patch.priority : existing.priority,
    updatedAt: nowIso(),
  };
}

export function toStorageError(cause: unknown, message: string): AppError {
  if (cause instanceof AppError) {
    return cause;
  }

  return new AppError("STORAGE", message, cause);
}

export function priorityLabel(
  priority: Todo["priority"],
): string {
  switch (priority) {
    case "low":
      return "Low";
    case "medium":
      return "Medium";
    case "high":
      return "High";
    default:
      return "None";
  }
}
