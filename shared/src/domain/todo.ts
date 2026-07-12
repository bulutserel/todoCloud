export type Priority = "none" | "low" | "medium" | "high";

export type Todo = {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  deadlineAt: string | null;
  reminderAt: string | null;
  /** Set when the reminder has been delivered; cleared if reminderAt changes. */
  reminderFiredAt: string | null;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
};

export type CreateTodoInput = {
  title: string;
  description?: string | null;
  deadlineAt?: string | null;
  reminderAt?: string | null;
  priority?: Priority;
};

export type UpdateTodoInput = {
  title?: string;
  description?: string | null;
  completed?: boolean;
  deadlineAt?: string | null;
  reminderAt?: string | null;
  reminderFiredAt?: string | null;
  priority?: Priority;
};
