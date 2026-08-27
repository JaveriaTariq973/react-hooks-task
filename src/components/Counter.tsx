import { useState, useEffect } from "react";

/**
 * Counter
 * -------
 * - useState holds the current count.
 * - useEffect runs a "side effect" (something outside of rendering,
 *   like touching document.title) whenever `count` changes, because
 *   `count` is listed in the dependency array [count].
 * - Conditional rendering: the message under the number changes
 *   depending on whether count is positive, negative, or zero.
 */
function Counter() {
  const [count, setCount] = useState<number>(0);

  // Runs after every render where `count` changed.
  // Side effect: keep the browser tab title in sync with the count.
  useEffect(() => {
    document.title = `Count: ${count}`;

    // Cleanup function — runs before the effect re-runs, and when
    // the component unmounts. Not strictly required here, but shown
    // so the pattern is on record.
    return () => {
      document.title = "Hooks Task";
    };
  }, [count]);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow p-6 text-center space-y-4">
      <h2 className="text-lg font-semibold text-slate-700">Counter</h2>

      <p className="text-5xl font-bold text-slate-900">{count}</p>

      {/* Conditional rendering based on count's value */}
      {count > 0 && <p className="text-green-600 text-sm">Positive ✅</p>}
      {count < 0 && <p className="text-red-600 text-sm">Negative ⚠️</p>}
      {count === 0 && <p className="text-slate-500 text-sm">Zero — start clicking!</p>}

      <div className="flex justify-center gap-2">
        <button
          onClick={decrement}
          className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
        >
          − Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition"
        >
          + Increment
        </button>
      </div>

      <p className="text-xs text-slate-400">
        Check the browser tab title — it updates via useEffect.
      </p>
    </div>
  );
}

export default Counter;
