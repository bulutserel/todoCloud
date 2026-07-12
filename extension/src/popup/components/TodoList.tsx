import type { Todo } from "@todocloud/shared";
import {
  formatDateTime,
  isOverdue,
  priorityLabel,
} from "@todocloud/shared";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="empty" role="status">
        <p className="empty-title">No todos yet</p>
        <p className="empty-copy">Add one above. Data stays in this extension.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list" aria-label="Todo list">
      {todos.map((todo) => {
        const overdue = isOverdue(todo.deadlineAt, todo.completed);
        const titleId = `ext-todo-title-${todo.id}`;

        return (
          <li
            key={todo.id}
            className={[
              "todo-item",
              todo.completed ? "is-completed" : "",
              overdue ? "is-overdue" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="todo-row">
              <input
                type="checkbox"
                className="todo-check"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
                aria-labelledby={titleId}
              />
              <div className="todo-body">
                <p id={titleId} className="todo-title">
                  {todo.title}
                </p>
                <div className="todo-meta">
                  {todo.priority !== "none" ? (
                    <span className={`badge badge-${todo.priority}`}>
                      {priorityLabel(todo.priority)}
                    </span>
                  ) : null}
                  {overdue ? <span className="badge badge-critical">Overdue</span> : null}
                  {todo.deadlineAt ? (
                    <span className={overdue ? "meta meta-critical" : "meta"}>
                      Due {formatDateTime(todo.deadlineAt)}
                    </span>
                  ) : null}
                  {todo.reminderAt ? (
                    <span className="meta">
                      Reminder {formatDateTime(todo.reminderAt)}
                    </span>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-danger"
                onClick={() => onDelete(todo.id)}
                aria-label={`Delete ${todo.title}`}
              >
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
