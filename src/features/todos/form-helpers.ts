import type { CreateTodoInput, Todo } from "@/domain/todo";
import {
  assertReminderNotAfterDeadline,
  combineDateAndTime,
  splitDateTime,
} from "@/lib/dates";
import { AppError } from "@/lib/errors";
import {
  emptyTodoFormValues,
  type TodoFormValues,
} from "@/features/todos/types";
import { priorityLabel } from "@todocloud/shared";

export function todoToFormValues(todo: Todo): TodoFormValues {
  const deadline = splitDateTime(todo.deadlineAt);
  const reminder = splitDateTime(todo.reminderAt);

  return {
    title: todo.title,
    description: todo.description ?? "",
    deadlineDate: deadline.date,
    deadlineTime: deadline.time,
    reminderDate: reminder.date,
    reminderTime: reminder.time,
    priority: todo.priority,
  };
}

export function formValuesToCreateInput(
  values: TodoFormValues,
): CreateTodoInput {
  if (values.deadlineTime && !values.deadlineDate) {
    throw new AppError("VALIDATION", "Choose a deadline date.");
  }

  if (values.reminderTime && !values.reminderDate) {
    throw new AppError("VALIDATION", "Choose a reminder date.");
  }

  const deadlineAt = combineDateAndTime(
    values.deadlineDate,
    values.deadlineTime,
  );
  const reminderAt = combineDateAndTime(
    values.reminderDate,
    values.reminderTime,
  );

  assertReminderNotAfterDeadline(reminderAt, deadlineAt);

  return {
    title: values.title,
    description: values.description || null,
    deadlineAt,
    reminderAt,
    priority: values.priority,
  };
}

export { emptyTodoFormValues, priorityLabel };
