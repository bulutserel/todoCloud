import type { Todo } from "@/domain/todo";
import { TodoList } from "@/features/todos/components/todo-list";
import type { TodoFormValues } from "@/features/todos/types";
import type { TodoSectionId } from "@/lib/todo-sections";

type TodoSectionProps = {
  sectionId: TodoSectionId;
  title: string;
  todos: Todo[];
  emptyTitle: string;
  emptyDescription: string;
  editingId: string | null;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, values: TodoFormValues) => Promise<boolean>;
  onDelete: (id: string) => void;
};

export function TodoSection({
  sectionId,
  title,
  todos,
  emptyTitle,
  emptyDescription,
  editingId,
  onToggle,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: TodoSectionProps) {
  const headingId = `section-${sectionId}-heading`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={headingId} className="text-sm font-medium text-text-secondary">
          {title}
        </h2>
        <p className="text-xs text-text-secondary" aria-live="polite">
          {todos.length}
        </p>
      </div>

      <TodoList
        todos={todos}
        editingId={editingId}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        listLabel={`${title} todos`}
        onToggle={onToggle}
        onEdit={onEdit}
        onCancelEdit={onCancelEdit}
        onSaveEdit={onSaveEdit}
        onDelete={onDelete}
      />
    </section>
  );
}
