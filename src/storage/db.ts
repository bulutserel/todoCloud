import Dexie, { type EntityTable } from "dexie";

import type { Todo } from "@/domain/todo";
import { AppError } from "@/lib/errors";

type LegacyTodoRecord = Partial<Todo> & {
  deadline?: string | null;
  reminder?: string | null;
};

class TodoCloudDatabase extends Dexie {
  todos!: EntityTable<Todo, "id">;

  constructor() {
    super("todoCloud");

    this.version(1).stores({
      todos: "id, completed, deadline, reminder, createdAt, priority",
    });

    this.version(2)
      .stores({
        todos: "id, completed, deadlineAt, reminderAt, createdAt, priority",
      })
      .upgrade(async (transaction) => {
        await transaction
          .table("todos")
          .toCollection()
          .modify((row: LegacyTodoRecord) => {
            if (row.deadlineAt === undefined) {
              row.deadlineAt = row.deadline ?? null;
            }
            if (row.reminderAt === undefined) {
              row.reminderAt = row.reminder ?? null;
            }
            delete row.deadline;
            delete row.reminder;
          });
      });

    this.version(3)
      .stores({
        todos: "id, completed, deadlineAt, reminderAt, createdAt, priority",
      })
      .upgrade(async (transaction) => {
        await transaction
          .table("todos")
          .toCollection()
          .modify((row: Partial<Todo>) => {
            if (row.reminderFiredAt === undefined) {
              row.reminderFiredAt = null;
            }
          });
      });
  }
}

let dbInstance: TodoCloudDatabase | null = null;

export function getDb(): TodoCloudDatabase {
  if (typeof window === "undefined") {
    throw new AppError(
      "STORAGE",
      "IndexedDB is only available in the browser.",
    );
  }

  if (!dbInstance) {
    dbInstance = new TodoCloudDatabase();
  }

  return dbInstance;
}
