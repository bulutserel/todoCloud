import type { Priority } from "@/domain/todo";

export type TodoFormValues = {
  title: string;
  description: string;
  deadlineDate: string;
  deadlineTime: string;
  reminderDate: string;
  reminderTime: string;
  priority: Priority;
};

export const emptyTodoFormValues: TodoFormValues = {
  title: "",
  description: "",
  deadlineDate: "",
  deadlineTime: "",
  reminderDate: "",
  reminderTime: "",
  priority: "none",
};
