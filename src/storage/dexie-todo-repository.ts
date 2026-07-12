import type {
  CreateTodoInput,
  Todo,
  UpdateTodoInput,
} from "@todocloud/shared";
import {
  AppError,
  createTodoEntity,
  sortTodos,
  toStorageError,
  updateTodoEntity,
} from "@todocloud/shared";
import { getDb } from "@/storage/db";
import type { TodoRepository } from "@/storage/todo-repository";

export class DexieTodoRepository implements TodoRepository {
  async list(): Promise<Todo[]> {
    try {
      const todos = await getDb().todos.toArray();
      return sortTodos(todos);
    } catch (error) {
      throw toStorageError(error, "Failed to list todos.");
    }
  }

  async get(id: string): Promise<Todo | null> {
    try {
      const todo = await getDb().todos.get(id);
      return todo ?? null;
    } catch (error) {
      throw toStorageError(error, "Failed to get todo.");
    }
  }

  async create(input: CreateTodoInput): Promise<Todo> {
    const todo = createTodoEntity(input);

    try {
      await getDb().todos.add(todo);
      return todo;
    } catch (error) {
      throw toStorageError(error, "Failed to create todo.");
    }
  }

  async update(id: string, patch: UpdateTodoInput): Promise<Todo> {
    const existing = await this.get(id);

    if (!existing) {
      throw new AppError("NOT_FOUND", `Todo not found: ${id}`);
    }

    const updated = updateTodoEntity(existing, patch);

    try {
      await getDb().todos.put(updated);
      return updated;
    } catch (error) {
      throw toStorageError(error, "Failed to update todo.");
    }
  }

  async delete(id: string): Promise<void> {
    const existing = await this.get(id);

    if (!existing) {
      throw new AppError("NOT_FOUND", `Todo not found: ${id}`);
    }

    try {
      await getDb().todos.delete(id);
    } catch (error) {
      throw toStorageError(error, "Failed to delete todo.");
    }
  }

  async toggleComplete(id: string): Promise<Todo> {
    const existing = await this.get(id);

    if (!existing) {
      throw new AppError("NOT_FOUND", `Todo not found: ${id}`);
    }

    return this.update(id, { completed: !existing.completed });
  }
}

export const todoRepository: TodoRepository = new DexieTodoRepository();
