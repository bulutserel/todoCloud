import { AppError } from "@/lib/errors";

export function notificationsSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

export function getNotificationPermission(): NotificationPermission | "unsupported" {
  if (!notificationsSupported()) {
    return "unsupported";
  }

  return Notification.permission;
}

/**
 * Request permission only when status is `default`.
 * Never re-prompts when already granted or denied.
 */
export async function ensureNotificationPermission(): Promise<
  NotificationPermission | "unsupported"
> {
  if (!notificationsSupported()) {
    return "unsupported";
  }

  if (Notification.permission !== "default") {
    return Notification.permission;
  }

  try {
    return await Notification.requestPermission();
  } catch (error) {
    throw new AppError(
      "UNKNOWN",
      "Could not request notification permission.",
      error,
    );
  }
}

export function showBrowserNotification(input: {
  title: string;
  body: string;
  tag: string;
}): boolean {
  if (!notificationsSupported() || Notification.permission !== "granted") {
    return false;
  }

  try {
    new Notification(input.title, {
      body: input.body,
      tag: input.tag,
    });
    return true;
  } catch {
    return false;
  }
}
