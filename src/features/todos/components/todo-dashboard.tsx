"use client";

import { useMemo } from "react";

import type { Todo } from "@/domain/todo";
import { TodoSection } from "@/features/todos/components/todo-section";
import type { TodoFormValues } from "@/features/todos/types";
import {
  visibleSectionsForStatus,
  type StatusFilter,
} from "@/lib/todo-query";
import {
  groupTodosBySection,
  TODO_SECTION_LABELS,
  type TodoSectionId,
} from "@/lib/todo-sections";

const SECTION_EMPTY: Record<
  TodoSectionId,
  { title: string; description: string }
> = {
  today: {
    title: "Nothing due today",
    description: "Enjoy the space — or add a todo with today’s deadline.",
  },
  upcoming: {
    title: "No upcoming todos",
    description: "Todos with a future deadline (or no deadline) show up here.",
  },
  overdue: {
    title: "You're all caught up",
    description: "No incomplete todos past their deadline.",
  },
  completed: {
    title: "No completed todos yet",
    description: "Finished work will collect here.",
  },
};

type TodoDashboardProps = {
  /** Already filtered by search/status/priority. */
  todos: Todo[];
  statusFilter: StatusFilter;
  editingId: string | null;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, values: TodoFormValues) => Promise<boolean>;
  onDelete: (id: string) => void;
};

export function TodoDashboard({
  todos,
  statusFilter,
  editingId,
  onToggle,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: TodoDashboardProps) {
  const sections = useMemo(() => groupTodosBySection(todos), [todos]);

  const visibleSections = useMemo(
    () => visibleSectionsForStatus(statusFilter),
    [statusFilter],
  );

  if (todos.length === 0) {
    return (
      <div
        className="rounded-[var(--radius-lg)] border border-dashed border-border/80 bg-surface px-5 py-10 shadow-[var(--shadow-card)]"
        role="status"
      >
        <p className="text-base font-medium text-text">No matching todos</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
          Try a different search or clear some filters.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {visibleSections.map((sectionId) => (
        <TodoSection
          key={sectionId}
          sectionId={sectionId}
          title={TODO_SECTION_LABELS[sectionId]}
          todos={sections[sectionId]}
          emptyTitle={SECTION_EMPTY[sectionId].title}
          emptyDescription={SECTION_EMPTY[sectionId].description}
          editingId={editingId}
          onToggle={onToggle}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onSaveEdit={onSaveEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
