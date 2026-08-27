import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const STORAGE_KEY = "hooks-task-todos";

/**
 * TodoApp
 * -------
 * - useState holds the list of todos and the text of the input box.
 * - useEffect #1 (mount only, [] dependency array) reads any saved
 *   todos from localStorage once, when the component first mounts.
 * - useEffect #2 (runs on every `todos` change) writes the current
 *   list back to localStorage, so the list survives a page refresh.
 * - List rendering: todos.map(...) turns state into JSX, and every
 *   <TodoItem> gets a unique `key` (the todo's id) so React can
 *   track each row correctly across re-renders.
 * - Conditional rendering: an empty-state message shows only when
 *   there are no todos, and the "X items left" footer only shows
 *   when the list isn't empty.
 * - Props: TodoApp passes id/text/completed + the onToggle/onDelete
 *   handlers down to each TodoItem — TodoItem never touches state
 *   directly.
 */
function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  // Effect #1: load saved todos once on mount.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []); // empty array => run once, like componentDidMount

  // Effect #2: persist todos every time the list changes.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = input.trim();
    if (trimmed === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="max-w-md mx-auto bg-slate-50 rounded-2xl shadow p-6 space-y-4">
      <h2 className="text-lg font-semibold text-slate-700">To-Do List</h2>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTodo()}
          placeholder="Add a task..."
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>

      <div className="flex gap-2 text-xs">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full capitalize ${
              filter === f
                ? "bg-indigo-600 text-white"
                : "bg-slate-200 text-slate-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Conditional rendering: empty state vs. list */}
      {visibleTodos.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-6">
          {todos.length === 0
            ? "No tasks yet — add one above."
            : "Nothing to show for this filter."}
        </p>
      ) : (
        <ul className="space-y-2">
          {/* List rendering with a stable, unique key per item */}
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              text={todo.text}
              completed={todo.completed}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}

      {todos.length > 0 && (
        <p className="text-xs text-slate-400 text-center">
          {remaining} item{remaining !== 1 ? "s" : ""} left
        </p>
      )}
    </div>
  );
}

export default TodoApp;
