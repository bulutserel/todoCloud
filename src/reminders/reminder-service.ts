import type { Todo } from "@/domain/todo";
import { formatDateTime } from "@/lib/dates";
import {
  ensureNotificationPermission,
  getNotificationPermission,
  showBrowserNotification,
} from "@/lib/notifications";
import type { TodoRepository } from "@/storage/todo-repository";

export type ReminderDelivery = {
  todoId: string;
  title: string;
  reminderAt: string;
};

type ReminderListener = (delivery: ReminderDelivery) => void;

/** Browsers clamp setTimeout; keep delays within a safe range. */
const MAX_TIMEOUT_MS = 2_147_483_647;

function isReminderPending(todo: Todo): boolean {
  if (todo.completed || !todo.reminderAt || todo.reminderFiredAt) {
    return false;
  }

  const reminderTime = new Date(todo.reminderAt).getTime();
  return !Number.isNaN(reminderTime);
}

export class ReminderService {
  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
  /** Tracks which reminderAt value is currently scheduled per todo. */
  private readonly scheduledReminderAt = new Map<string, string>();
  private readonly firingIds = new Set<string>();
  private readonly listeners = new Set<ReminderListener>();
  private onDataChanged: (() => void) | null = null;
  private permissionRequest: Promise<void> | null = null;

  constructor(private readonly repository: TodoRepository) {}

  setOnDataChanged(handler: (() => void) | null): void {
    this.onDataChanged = handler;
  }

  subscribe(listener: ReminderListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  stop(): void {
    for (const id of [...this.timers.keys()]) {
      this.clearTimer(id);
    }
  }

  /**
   * Reconcile timers with the latest todo list.
   * Call whenever todos change (load, create, update, delete, complete).
   */
  sync(todos: Todo[]): void {
    const activeIds = new Set<string>();

    for (const todo of todos) {
      if (!isReminderPending(todo)) {
        this.clearTimer(todo.id);
        continue;
      }

      activeIds.add(todo.id);
      this.schedule(todo);
    }

    for (const id of [...this.timers.keys()]) {
      if (!activeIds.has(id)) {
        this.clearTimer(id);
      }
    }

    const needsPermission = todos.some(
      (todo) =>
        isReminderPending(todo) &&
        new Date(todo.reminderAt as string).getTime() > Date.now(),
    );

    if (needsPermission) {
      void this.requestPermissionIfNeeded();
    }
  }

  private schedule(todo: Todo): void {
    if (!todo.reminderAt) {
      return;
    }

    const reminderAt = todo.reminderAt;
    const delay = new Date(reminderAt).getTime() - Date.now();

    if (
      delay > 0 &&
      this.timers.has(todo.id) &&
      this.scheduledReminderAt.get(todo.id) === reminderAt
    ) {
      return;
    }

    this.clearTimer(todo.id);

    if (delay <= 0) {
      void this.fire(todo.id);
      return;
    }

    const handle = setTimeout(() => {
      void (async () => {
        const current = await this.repository.get(todo.id);
        if (!current || !isReminderPending(current)) {
          this.clearTimer(todo.id);
          return;
        }

        const remaining = new Date(current.reminderAt as string).getTime() - Date.now();
        if (remaining > 0) {
          this.clearTimer(todo.id);
          this.schedule(current);
          return;
        }

        await this.fire(todo.id);
      })();
    }, Math.min(delay, MAX_TIMEOUT_MS));

    this.timers.set(todo.id, handle);
    this.scheduledReminderAt.set(todo.id, reminderAt);
  }

  private clearTimer(todoId: string): void {
    const handle = this.timers.get(todoId);
    if (handle !== undefined) {
      clearTimeout(handle);
      this.timers.delete(todoId);
    }
    this.scheduledReminderAt.delete(todoId);
  }

  private async requestPermissionIfNeeded(): Promise<void> {
    const permission = getNotificationPermission();
    if (permission !== "default") {
      return;
    }

    if (!this.permissionRequest) {
      this.permissionRequest = ensureNotificationPermission()
        .then(() => undefined)
        .catch(() => undefined)
        .finally(() => {
          this.permissionRequest = null;
        });
    }

    await this.permissionRequest;
  }

  private async fire(todoId: string): Promise<void> {
    if (this.firingIds.has(todoId)) {
      return;
    }

    this.firingIds.add(todoId);
    this.clearTimer(todoId);

    try {
      const todo = await this.repository.get(todoId);
      if (!todo || !isReminderPending(todo)) {
        return;
      }

      const reminderAt = todo.reminderAt as string;
      const firedAt = new Date().toISOString();
      await this.repository.update(todoId, { reminderFiredAt: firedAt });

      await this.requestPermissionIfNeeded();

      const delivery: ReminderDelivery = {
        todoId: todo.id,
        title: todo.title,
        reminderAt,
      };

      const usedBrowser = showBrowserNotification({
        title: todo.title,
        body: `Reminder · ${formatDateTime(reminderAt)}`,
        tag: `todo-reminder-${todo.id}`,
      });

      if (!usedBrowser) {
        this.emit(delivery);
      }

      this.onDataChanged?.();
    } finally {
      this.firingIds.delete(todoId);
    }
  }

  private emit(delivery: ReminderDelivery): void {
    for (const listener of this.listeners) {
      listener(delivery);
    }
  }
}
