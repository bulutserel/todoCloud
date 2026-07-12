"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Todo } from "@/domain/todo";
import { formatDateTime } from "@/lib/dates";
import { reminderService, type ReminderDelivery } from "@/reminders";

type ReminderRuntimeProps = {
  todos: Todo[];
  ready: boolean;
  onTodosChanged: () => void;
  onComplete: (todoId: string) => Promise<unknown>;
};

export function ReminderRuntime({
  todos,
  ready,
  onTodosChanged,
  onComplete,
}: ReminderRuntimeProps) {
  const [toast, setToast] = useState<ReminderDelivery | null>(null);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    reminderService.setOnDataChanged(onTodosChanged);
    return () => {
      reminderService.setOnDataChanged(null);
    };
  }, [onTodosChanged]);

  useEffect(() => {
    if (!ready) {
      return;
    }
    reminderService.sync(todos);
  }, [todos, ready]);

  useEffect(() => {
    return reminderService.subscribe((delivery) => {
      setToast(delivery);
    });
  }, []);

  useEffect(() => {
    return () => {
      reminderService.stop();
    };
  }, []);

  if (!toast) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-[var(--radius-lg)] border border-border/60 bg-surface p-4 shadow-[var(--shadow-card)] sm:left-auto"
      role="status"
      aria-live="polite"
    >
      <p className="text-sm font-medium text-text">{toast.title}</p>
      <p className="mt-1 text-sm text-text-secondary">
        Reminder · {formatDateTime(toast.reminderAt)}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          type="button"
          disabled={completing}
          onClick={() => {
            setCompleting(true);
            void onComplete(toast.todoId).finally(() => {
              setCompleting(false);
              setToast(null);
            });
          }}
        >
          {completing ? "Updating…" : "Mark completed"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => setToast(null)}>
          Dismiss
        </Button>
      </div>
    </div>
  );
}
