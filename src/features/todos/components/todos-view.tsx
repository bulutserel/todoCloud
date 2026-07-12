"use client";

import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { ReminderRuntime } from "@/features/todos/components/reminder-runtime";
import { TodoCalendar } from "@/features/todos/components/todo-calendar";
import { TodoDashboard } from "@/features/todos/components/todo-dashboard";
import { TodoForm } from "@/features/todos/components/todo-form";
import { TodoSearch } from "@/features/todos/components/todo-search";
import { TodoToolbar } from "@/features/todos/components/todo-toolbar";
import type { AppViewMode } from "@/features/todos/components/view-switcher";
import { formValuesToCreateInput } from "@/features/todos/form-helpers";
import { useTodos } from "@/features/todos/hooks/use-todos";
import type { TodoFormValues } from "@/features/todos/types";
import { isAppError } from "@/lib/errors";
import { DEFAULT_TODO_QUERY, filterTodos, type TodoQuery } from "@/lib/todo-query";

export function TodosView() {
  const {
    todos,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleComplete,
    clearError,
    refreshTodos,
  } = useTodos();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [query, setQuery] = useState<TodoQuery>(DEFAULT_TODO_QUERY);
  const [view, setView] = useState<AppViewMode>("dashboard");

  const filteredTodos = useMemo(
    () => filterTodos(todos, query),
    [todos, query],
  );

  const handleTodosChanged = useCallback(() => {
    void refreshTodos();
  }, [refreshTodos]);

  async function submitFormValues(
    values: TodoFormValues,
    save: (input: ReturnType<typeof formValuesToCreateInput>) => Promise<unknown>,
  ): Promise<boolean> {
    try {
      const input = formValuesToCreateInput(values);
      const result = await save(input);
      return result != null && result !== false;
    } catch (err) {
      if (isAppError(err)) {
        throw err;
      }
      return false;
    }
  }

  async function handleCreate(values: TodoFormValues) {
    const ok = await submitFormValues(values, (input) => createTodo(input));
    if (ok) {
      setIsCreateOpen(false);
    }
    return ok;
  }

  function handleCancelCreate() {
    setIsCreateOpen(false);
  }

  async function handleSaveEdit(id: string, values: TodoFormValues) {
    const ok = await submitFormValues(values, (input) => updateTodo(id, input));
    if (ok) {
      setEditingId(null);
    }
    return ok;
  }

  function handleDelete(id: string) {
    const todo = todos.find((item) => item.id === id);
    const label = todo?.title ?? "this todo";
    const confirmed = window.confirm(`Delete “${label}”?`);

    if (!confirmed) {
      return;
    }

    if (editingId === id) {
      setEditingId(null);
    }

    void deleteTodo(id);
  }

  const listHandlers = {
    onToggle: (id: string) => {
      void toggleComplete(id);
    },
    onEdit: setEditingId,
    onCancelEdit: () => setEditingId(null),
    onSaveEdit: handleSaveEdit,
    onDelete: handleDelete,
  };

  return (
    <div className="flex flex-1 flex-col">
      <ReminderRuntime
        todos={todos}
        ready={!loading}
        onTodosChanged={handleTodosChanged}
        onComplete={toggleComplete}
      />

      <header className="border-b border-white/20 bg-primary px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold tracking-tight text-white">
            todoCloud
          </p>
          <TodoSearch
            value={query.search}
            onChange={(search) => setQuery({ ...query, search })}
          />
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10"
        tabIndex={-1}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h1 className="text-3xl font-semibold tracking-tight text-text">
              {view === "dashboard" ? "Dashboard" : "Calendar"}
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
              {view === "dashboard"
                ? "Today, upcoming, and overdue — search and filter your local todos."
                : "Plan by deadline — pick a day to see what’s due."}
            </p>
          </div>
          {!isCreateOpen ? (
            <Button
              type="button"
              aria-expanded={false}
              className="shrink-0 self-start px-3 py-2"
              onClick={() => setIsCreateOpen(true)}
            >
              Add todo
            </Button>
          ) : null}
        </div>

        <TodoToolbar
          view={view}
          onViewChange={setView}
          query={query}
          onQueryChange={setQuery}
          resultCount={loading ? 0 : filteredTodos.length}
        />

        {isCreateOpen ? (
          <section
            aria-labelledby="add-todo-heading"
            className="flex flex-col gap-3"
          >
            <h2
              id="add-todo-heading"
              className="text-sm font-medium text-text-secondary"
            >
              Add todo
            </h2>
            <TodoForm
              mode="create"
              submitLabel="Add todo"
              onSubmit={handleCreate}
              onCancel={handleCancelCreate}
            />
          </section>
        ) : null}

        {error ? (
          <div
            className="rounded-[var(--radius-md)] border border-error/30 bg-error/5 px-4 py-3 text-sm text-error"
            role="alert"
          >
            <div className="flex items-start justify-between gap-3">
              <p>{error}</p>
              <Button
                type="button"
                variant="ghost"
                className="shrink-0 px-2 py-1 text-error hover:text-error"
                onClick={clearError}
              >
                Dismiss
              </Button>
            </div>
          </div>
        ) : null}

        {loading ? (
          <p
            className="text-sm text-text-secondary"
            role="status"
            aria-live="polite"
          >
            Loading…
          </p>
        ) : view === "dashboard" ? (
          <TodoDashboard
            todos={filteredTodos}
            statusFilter={query.status}
            editingId={editingId}
            {...listHandlers}
          />
        ) : (
          <TodoCalendar
            todos={filteredTodos}
            editingId={editingId}
            {...listHandlers}
          />
        )}
      </main>
    </div>
  );
}
