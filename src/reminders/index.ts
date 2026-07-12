import { ReminderService } from "@/reminders/reminder-service";
import { todoRepository } from "@/storage/dexie-todo-repository";

export type { ReminderDelivery } from "@/reminders/reminder-service";
export const reminderService = new ReminderService(todoRepository);
