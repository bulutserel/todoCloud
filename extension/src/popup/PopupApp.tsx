import { CreateTodoForm } from "./components/CreateTodoForm";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/use-todos";

const WEB_APP_URL =
  import.meta.env.VITE_WEB_APP_URL?.trim() || "http://localhost:3000";

export function PopupApp() {
  const {
    todos,
    loading,
    error,
    clearError,
    createTodo,
    deleteTodo,
    toggleComplete,
  } = useTodos();

  return (
    <div className="popup">
      <header className="popup-header">
        <p className="brand">todoCloud</p>
        <a
          className="btn btn-secondary btn-small"
          href={WEB_APP_URL}
          target="_blank"
          rel="noreferrer"
        >
          Open Web App
        </a>
      </header>

      <main className="popup-main">
        <CreateTodoForm
          onCreate={async (input) => {
            const created = await createTodo(input);
            return created !== null;
          }}
        />

        {error ? (
          <div className="banner" role="alert">
            <p>{error}</p>
            <button type="button" className="btn btn-ghost btn-small" onClick={clearError}>
              Dismiss
            </button>
          </div>
        ) : null}

        <section aria-labelledby="list-heading">
          <div className="section-head">
            <h2 id="list-heading">Todos</h2>
            {!loading ? (
              <span className="count">
                {todos.length} {todos.length === 1 ? "item" : "items"}
              </span>
            ) : null}
          </div>

          {loading ? (
            <p className="muted" role="status">
              Loading…
            </p>
          ) : (
            <TodoList
              todos={todos}
              onToggle={(id) => {
                void toggleComplete(id);
              }}
              onDelete={(id) => {
                const todo = todos.find((item) => item.id === id);
                const ok = window.confirm(
                  `Delete “${todo?.title ?? "this todo"}”?`,
                );
                if (ok) {
                  void deleteTodo(id);
                }
              }}
            />
          )}
        </section>
      </main>
    </div>
  );
}
