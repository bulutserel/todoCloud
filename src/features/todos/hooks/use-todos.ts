"use client";

import { useCallback, useEffect, useState } from "react";

import type { CreateTodoInput, Todo, UpdateTodoInput } from "@/domain/todo";
import { isAppError } from "@/lib/errors";
import { todoRepository } from "@/storage/dexie-todo-repository";

type UseTodosResult = {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  createTodo: (input: CreateTodoInput) => Promise<Todo | null>;
  updateTodo: (id: string, patch: UpdateTodoInput) => Promise<Todo | null>;
  deleteTodo: (id: string) => Promise<boolean>;
  toggleComplete: (id: string) => Promise<Todo | null>;
  clearError: () => void;
  refreshTodos: () => Promise<void>;
};

function toUserMessage(error: unknown): string {
  if (isAppError(error)) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong.";
}

export function useTodos(): UseTodosResult {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshTodos = useCallback(async () => {
    const next = await todoRepository.list();
    setTodos(next);
  }, []);

  const runMutation = useCallback(
    async <T,>(action: () => Promise<T>): Promise<T | null> => {
      setError(null);

      try {
        const result = await action();
        await refreshTodos();
        return result;
      } catch (err) {
        setError(toUserMessage(err));
        return null;
      }
    },
    [refreshTodos],
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const next = await todoRepository.list();
        if (!cancelled) {
          setTodos(next);
        }
      } catch (err) {
        if (!cancelled) {
          setError(toUserMessage(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    todos,
    loading,
    error,
    createTodo: (input) => runMutation(() => todoRepository.create(input)),
    updateTodo: (id, patch) =>
      runMutation(() => todoRepository.update(id, patch)),
    deleteTodo: async (id) => {
      const result = await runMutation(async () => {
        await todoRepository.delete(id);
        return true as const;
      });
      return result !== null;
    },
    toggleComplete: (id) =>
      runMutation(() => todoRepository.toggleComplete(id)),
    clearError: () => setError(null),
    refreshTodos,
  };
}
