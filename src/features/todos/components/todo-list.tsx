import type { Todo } from "@/domain/todo";
import { EmptyState } from "@/features/todos/components/empty-state";
import { TodoItem } from "@/features/todos/components/todo-item";
import type { TodoFormValues } from "@/features/todos/types";

type TodoListProps = {
  todos: Todo[];
  editingId: string | null;
  emptyTitle: string;
  emptyDescription: string;
  listLabel: string;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onCancelEdit: () => void;
  onSaveEdit: (id: string, values: TodoFormValues) => Promise<boolean>;
  onDelete: (id: string) => void;
};

export function TodoList({
  todos,
  editingId,
  emptyTitle,
  emptyDescription,
  listLabel,
  onToggle,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
}: TodoListProps) {
  if (todos.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <ul className="flex list-none flex-col gap-3 p-0" aria-label={listLabel}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isEditing={editingId === todo.id}
          onToggle={onToggle}
          onEdit={onEdit}
          onCancelEdit={onCancelEdit}
          onSaveEdit={onSaveEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
