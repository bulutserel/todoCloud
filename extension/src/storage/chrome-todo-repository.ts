import type {
  CreateTodoInput,
  Todo,
  TodoRepository,
  UpdateTodoInput,
} from "@todocloud/shared";
import {
  AppError,
  createTodoEntity,
  sortTodos,
  toStorageError,
  updateTodoEntity,
} from "@todocloud/shared";

const STORAGE_KEY = "todocloud.todos";

async function readTodos(): Promise<Todo[]> {
  const result = await chrome.storage.local.get(STORAGE_KEY);
  const todos = result[STORAGE_KEY];
  return Array.isArray(todos) ? (todos as Todo[]) : [];
}

async function writeTodos(todos: Todo[]): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEY]: todos });
}

/**
 * Extension storage adapter. Isolated from the web app's IndexedDB.
 * Same TodoRepository port → swap later for a syncing ApiTodoRepository.
 */
export class ChromeTodoRepository implements TodoRepository {
  async list(): Promise<Todo[]> {
    try {
      return sortTodos(await readTodos());
    } catch (error) {
      throw toStorageError(error, "Failed to list todos.");
    }
  }

  async get(id: string): Promise<Todo | null> {
    try {
      const todos = await readTodos();
      return todos.find((todo) => todo.id === id) ?? null;
    } catch (error) {
      throw toStorageError(error, "Failed to get todo.");
    }
  }

  async create(input: CreateTodoInput): Promise<Todo> {
    const todo = createTodoEntity(input);

    try {
      const todos = await readTodos();
      todos.push(todo);
      await writeTodos(todos);
      return todo;
    } catch (error) {
      throw toStorageError(error, "Failed to create todo.");
    }
  }

  async update(id: string, patch: UpdateTodoInput): Promise<Todo> {
    const todos = await readTodos();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index < 0) {
      throw new AppError("NOT_FOUND", `Todo not found: ${id}`);
    }

    const updated = updateTodoEntity(todos[index], patch);
    todos[index] = updated;

    try {
      await writeTodos(todos);
      return updated;
    } catch (error) {
      throw toStorageError(error, "Failed to update todo.");
    }
  }

  async delete(id: string): Promise<void> {
    const todos = await readTodos();
    const next = todos.filter((todo) => todo.id !== id);

    if (next.length === todos.length) {
      throw new AppError("NOT_FOUND", `Todo not found: ${id}`);
    }

    try {
      await writeTodos(next);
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

export const todoRepository: TodoRepository = new ChromeTodoRepository();
