import type { FormEvent } from "react";
import { useState } from "react";

import type { Priority } from "@todocloud/shared";
import { isAppError, priorityLabel } from "@todocloud/shared";

type CreateFormProps = {
  onCreate: (input: {
    title: string;
    description: string | null;
    priority: Priority;
  }) => Promise<boolean>;
};

const priorities: Priority[] = ["none", "low", "medium", "high"];

export function CreateTodoForm({ onCreate }: CreateFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("none");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) {
      setError("Title is required.");
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const ok = await onCreate({
        title: nextTitle,
        description: null,
        priority,
      });
      if (ok) {
        setTitle("");
        setPriority("none");
      }
    } catch (err) {
      setError(isAppError(err) ? err.message : "Could not create todo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <label className="field">
        <span className="field-label">New todo</span>
        <input
          className="control"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs doing?"
          autoComplete="off"
          required
          aria-label="Todo title"
        />
      </label>

      <label className="field">
        <span className="field-label">Priority</span>
        <select
          className="control"
          value={priority}
          onChange={(event) => setPriority(event.target.value as Priority)}
          aria-label="Priority"
        >
          {priorities.map((value) => (
            <option key={value} value={value}>
              {priorityLabel(value)}
            </option>
          ))}
        </select>
      </label>

      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Adding…" : "Add todo"}
      </button>
    </form>
  );
}
