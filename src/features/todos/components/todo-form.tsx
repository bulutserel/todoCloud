"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { controlClassName } from "@/components/ui/control-styles";
import { TextField } from "@/components/ui/text-field";
import type { Priority } from "@/domain/todo";
import { DateTimeFields } from "@/features/todos/components/date-time-fields";
import { priorityLabel } from "@/features/todos/form-helpers";
import { emptyTodoFormValues, type TodoFormValues } from "@/features/todos/types";
import { isAppError } from "@/lib/errors";

type TodoFormProps = {
  mode: "create" | "edit";
  initialValues?: TodoFormValues;
  submitLabel: string;
  onSubmit: (values: TodoFormValues) => Promise<boolean>;
  onCancel?: () => void;
};

const priorities: Priority[] = ["none", "low", "medium", "high"];

export function TodoForm({
  mode,
  initialValues = emptyTodoFormValues,
  submitLabel,
  onSubmit,
  onCancel,
}: TodoFormProps) {
  const [values, setValues] = useState<TodoFormValues>(initialValues);
  const [titleError, setTitleError] = useState<string | undefined>();
  const [scheduleError, setScheduleError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  function updateField<K extends keyof TodoFormValues>(
    key: K,
    value: TodoFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextTitle = values.title.trim();
    if (!nextTitle) {
      setTitleError("Title is required.");
      return;
    }

    setTitleError(undefined);
    setScheduleError(undefined);
    setSubmitting(true);

    try {
      const ok = await onSubmit({
        ...values,
        title: nextTitle,
        description: values.description.trim(),
      });

      if (ok && mode === "create") {
        setValues(emptyTodoFormValues);
      }
    } catch (error) {
      setScheduleError(
        isAppError(error) ? error.message : "Check the deadline and reminder.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border/60 bg-surface p-4 shadow-[var(--shadow-card)] motion-safe:animate-[fade-in_180ms_ease-out]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && onCancel) {
          event.preventDefault();
          onCancel();
        }
      }}
    >
      <TextField
        label="Title"
        name="title"
        value={values.title}
        onChange={(event) => updateField("title", event.target.value)}
        error={titleError}
        placeholder="What needs doing?"
        autoComplete="off"
        required
        autoFocus={mode === "edit"}
      />

      <TextField
        as="textarea"
        label="Description"
        name="description"
        value={values.description}
        onChange={(event) => updateField("description", event.target.value)}
        placeholder="Optional notes"
      />

      <DateTimeFields
        legend="Deadline"
        dateName="deadlineDate"
        timeName="deadlineTime"
        dateValue={values.deadlineDate}
        timeValue={values.deadlineTime}
        onDateChange={(value) => updateField("deadlineDate", value)}
        onTimeChange={(value) => updateField("deadlineTime", value)}
      />

      <DateTimeFields
        legend="Reminder"
        dateName="reminderDate"
        timeName="reminderTime"
        dateValue={values.reminderDate}
        timeValue={values.reminderTime}
        onDateChange={(value) => updateField("reminderDate", value)}
        onTimeChange={(value) => updateField("reminderTime", value)}
      />

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-text">Priority</span>
        <select
          name="priority"
          value={values.priority}
          onChange={(event) =>
            updateField("priority", event.target.value as Priority)
          }
          className={controlClassName}
          aria-label="Priority"
        >
          {priorities.map((priority) => (
            <option key={priority} value={priority}>
              {priorityLabel(priority)}
            </option>
          ))}
        </select>
      </label>

      {scheduleError ? (
        <p className="text-sm text-error" role="alert">
          {scheduleError}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2 pt-1">
        <Button type="submit" disabled={submitting}>
          {submitting ? "Saving…" : submitLabel}
        </Button>
        {onCancel ? (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
