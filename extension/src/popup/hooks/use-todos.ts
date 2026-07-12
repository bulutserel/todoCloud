import { useCallback, useEffect, useState } from "react";

import type { CreateTodoInput, Todo, UpdateTodoInput } from "@todocloud/shared";
import { isAppError } from "@todocloud/shared";
import { todoRepository } from "@extension/storage";

function toUserMessage(error: unknown): string {
  if (isAppError(error)) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong.";
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const next = await todoRepository.list();
    setTodos(next);
  }, []);

  const runMutation = useCallback(
    async <T,>(action: () => Promise<T>): Promise<T | null> => {
      setError(null);
      try {
        const result = await action();
        await refresh();
        return result;
      } catch (err) {
        setError(toUserMessage(err));
        return null;
      }
    },
    [refresh],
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
    clearError: () => setError(null),
    createTodo: (input: CreateTodoInput) =>
      runMutation(() => todoRepository.create(input)),
    updateTodo: (id: string, patch: UpdateTodoInput) =>
      runMutation(() => todoRepository.update(id, patch)),
    deleteTodo: async (id: string) => {
      const result = await runMutation(async () => {
        await todoRepository.delete(id);
        return true as const;
      });
      return result !== null;
    },
    toggleComplete: (id: string) =>
      runMutation(() => todoRepository.toggleComplete(id)),
  };
}
