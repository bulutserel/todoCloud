import { AppError } from "../lib/errors";

/** Split an ISO datetime into local `YYYY-MM-DD` and `HH:mm` for native inputs. */
export function splitDateTime(iso: string | null | undefined): {
  date: string;
  time: string;
} {
  if (!iso) {
    return { date: "", time: "" };
  }

  const value = new Date(iso);
  if (Number.isNaN(value.getTime())) {
    return { date: "", time: "" };
  }

  const date = [
    value.getFullYear(),
    String(value.getMonth() + 1).padStart(2, "0"),
    String(value.getDate()).padStart(2, "0"),
  ].join("-");

  const time = [
    String(value.getHours()).padStart(2, "0"),
    String(value.getMinutes()).padStart(2, "0"),
  ].join(":");

  return { date, time };
}

/**
 * Combine local date + time into a UTC ISO-8601 string.
 * Empty date → null. Date without time defaults to 00:00 local.
 */
export function combineDateAndTime(
  date: string,
  time: string,
): string | null {
  const trimmedDate = date.trim();
  if (!trimmedDate) {
    return null;
  }

  const trimmedTime = time.trim() || "00:00";
  const value = new Date(`${trimmedDate}T${trimmedTime}:00`);

  if (Number.isNaN(value.getTime())) {
    throw new AppError("VALIDATION", "Enter a valid date and time.");
  }

  return value.toISOString();
}

export function formatDateTime(iso: string): string {
  const value = new Date(iso);
  if (Number.isNaN(value.getTime())) {
    return iso;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(value);
}

/** Incomplete todos past their deadline are overdue. */
export function isOverdue(
  deadlineAt: string | null,
  completed: boolean,
  now: Date = new Date(),
): boolean {
  if (completed || !deadlineAt) {
    return false;
  }

  const deadline = new Date(deadlineAt);
  if (Number.isNaN(deadline.getTime())) {
    return false;
  }

  return deadline.getTime() < now.getTime();
}

export function assertReminderNotAfterDeadline(
  reminderAt: string | null,
  deadlineAt: string | null,
): void {
  if (!reminderAt || !deadlineAt) {
    return;
  }

  const reminder = new Date(reminderAt);
  const deadline = new Date(deadlineAt);

  if (Number.isNaN(reminder.getTime()) || Number.isNaN(deadline.getTime())) {
    throw new AppError("VALIDATION", "Enter a valid date and time.");
  }

  if (reminder.getTime() > deadline.getTime()) {
    throw new AppError(
      "VALIDATION",
      "Reminder must be on or before the deadline.",
    );
  }
}
