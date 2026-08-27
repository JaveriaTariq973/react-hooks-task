/**
 * TodoItem
 * --------
 * A "dumb"/presentational functional component. It owns no state of
 * its own — everything it needs comes in as props from the parent
 * (TodoApp), and every action it triggers is just a prop function
 * call passed back up. This is "props passing" in both directions:
 * data down (id, text, completed), events up (onToggle, onDelete).
 */
type TodoItemProps = {
  id: number;
  text: string;
  completed: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TodoItem({ id, text, completed, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 bg-white rounded-lg px-4 py-2 shadow-sm">
      <label className="flex items-center gap-3 flex-1 cursor-pointer">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
          className="h-4 w-4 accent-indigo-600"
        />
        {/* Conditional rendering: strike-through text when completed */}
        <span
          className={
            completed ? "line-through text-slate-400" : "text-slate-700"
          }
        >
          {text}
        </span>
      </label>

      <button
        onClick={() => onDelete(id)}
        className="text-xs text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
