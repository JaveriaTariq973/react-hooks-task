import { useState } from "react";
import Counter from "./components/Counter";
import TodoApp from "./components/TodoApp";

/**
 * App
 * ---
 * Top-level functional component. Owns which "tab" is active and
 * conditionally renders Counter or TodoApp based on it. This is the
 * simplest form of conditional rendering: an if/else via a ternary.
 */
type Tab = "counter" | "todo";

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("counter");

  return (
    <div className="min-h-screen py-10 px-4">
      <header className="max-w-md mx-auto text-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Hooks Task</h1>
        <p className="text-sm text-slate-500">
          Functional components · props · useState · useEffect
        </p>
      </header>

      <nav className="max-w-md mx-auto flex justify-center gap-2 mb-6">
        <button
          onClick={() => setActiveTab("counter")}
          className={`px-4 py-2 rounded-lg text-sm ${
            activeTab === "counter"
              ? "bg-slate-800 text-white"
              : "bg-white text-slate-600 border border-slate-200"
          }`}
        >
          Counter
        </button>
        <button
          onClick={() => setActiveTab("todo")}
          className={`px-4 py-2 rounded-lg text-sm ${
            activeTab === "todo"
              ? "bg-slate-800 text-white"
              : "bg-white text-slate-600 border border-slate-200"
          }`}
        >
          To-Do
        </button>
      </nav>

      {/* Conditional rendering: only one view mounts at a time */}
      {activeTab === "counter" ? <Counter /> : <TodoApp />}
    </div>
  );
}

export default App;
