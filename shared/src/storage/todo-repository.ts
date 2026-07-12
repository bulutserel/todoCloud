import type { CreateTodoInput, Todo, UpdateTodoInput } from "../domain/todo";

/**
 * Storage port shared by web (Dexie) and extension (chrome.storage).
 * Future sync: add an ApiTodoRepository behind the same interface.
 */
export interface TodoRepository {
  list(): Promise<Todo[]>;
  get(id: string): Promise<Todo | null>;
  create(input: CreateTodoInput): Promise<Todo>;
  update(id: string, patch: UpdateTodoInput): Promise<Todo>;
  delete(id: string): Promise<void>;
  toggleComplete(id: string): Promise<Todo>;
}
