"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Priority, Todo } from "@/domain/todo";
import { TodoForm } from "@/features/todos/components/todo-form";
import { priorityLabel, todoToFormValues } from "@/features/todos/form-helpers";
import type { TodoFormValues } from "@/features/todos/types";
import { formatDateTime, isOverdue } from "@/lib/dates";
import { isDueToday } from "@/lib/todo-sections";

type TodoItemProps = {
  todo: Todo;
  isEditing: boolean;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, values: TodoFormValues) => Promise<boolean>;
  onDelete: (id: string) => void;
};

function priorityTone(
  priority: Priority,
): "neutral" | "warning" | "critical" {
  if (priority === "high") {
    return "critical";
  }
  if (priority === "medium") {
    return "warning";
  }
  return "neutral";
}

export function TodoItem({
  todo,
  isEditing,
  onToggle,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: TodoItemProps) {
  const titleId = `todo-title-${todo.id}`;
  const overdue = isOverdue(todo.deadlineAt, todo.completed);
  const dueToday = isDueToday(todo);
  const hasReminder = Boolean(todo.reminderAt) && !todo.completed;

  if (isEditing) {
    return (
      <li>
        <TodoForm
          key={todo.id}
          mode="edit"
          submitLabel="Save changes"
          initialValues={todoToFormValues(todo)}
          onSubmit={(values) => onSaveEdit(todo.id, values)}
          onCancel={onCancelEdit}
        />
      </li>
    );
  }

  return (
    <li
      className={[
        "rounded-[var(--radius-lg)] border bg-surface px-4 py-3 shadow-[var(--shadow-card)]",
        "transition-opacity duration-200 motion-safe:animate-[fade-in_180ms_ease-out]",
        overdue ? "border-critical" : "border-border/60",
        todo.completed ? "opacity-60" : "opacity-100",
      ].join(" ")}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          labelledBy={titleId}
          checked={todo.completed}
          onCheckedChange={() => onToggle(todo.id)}
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p
              id={titleId}
              className={[
                "text-base font-medium text-text",
                todo.completed ? "line-through text-text-secondary" : "",
              ].join(" ")}
            >
              {todo.title}
            </p>
            {overdue ? <Badge tone="critical">Overdue</Badge> : null}
            {dueToday ? <Badge tone="highlight">Due today</Badge> : null}
            {hasReminder ? <Badge tone="highlight">Reminder</Badge> : null}
            {todo.priority !== "none" ? (
              <Badge tone={priorityTone(todo.priority)}>
                {priorityLabel(todo.priority)}
              </Badge>
            ) : null}
          </div>

          {todo.description ? (
            <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-text-secondary">
              {todo.description}
            </p>
          ) : null}

          <dl className="mt-3 flex flex-col gap-1 text-sm text-text-secondary sm:flex-row sm:flex-wrap sm:gap-x-4">
            {todo.deadlineAt ? (
              <div className="flex gap-1">
                <dt className="font-medium text-text">Deadline</dt>
                <dd className={overdue ? "text-critical" : undefined}>
                  {formatDateTime(todo.deadlineAt)}
                </dd>
              </div>
            ) : null}
            {todo.reminderAt ? (
              <div className="flex gap-1">
                <dt className="font-medium text-text">Reminder</dt>
                <dd>{formatDateTime(todo.reminderAt)}</dd>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="flex shrink-0 gap-1">
          <Button
            type="button"
            variant="secondary"
            className="px-2.5 py-1.5"
            onClick={() => onEdit(todo.id)}
            aria-label={`Edit ${todo.title}`}
          >
            Edit
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="px-2.5 py-1.5 text-error hover:text-error"
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete ${todo.title}`}
          >
            Delete
          </Button>
        </div>
      </div>
    </li>
  );
}
