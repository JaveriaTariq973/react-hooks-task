# React Hooks & Component Notes

Notes for the internship task: functional components, props, `useState`,
`useEffect`, conditional rendering, list rendering with keys.
Companion code lives in `src/components/Counter.tsx` and `src/components/TodoApp.tsx`.

---

## 1. Functional components

A functional component is just a JS function that returns JSX.

```tsx
function Greeting() {
  return <h1>Hello</h1>;
}
```

No `this`, no class boilerplate — state and lifecycle come from hooks instead.

## 2. Props

Props are how a **parent** passes data + callbacks **down** to a **child**.
Props are read-only inside the child — never mutate a prop directly.

```tsx
// Parent
<TodoItem id={1} text="Buy milk" completed={false} onToggle={toggleTodo} />

// Child
function TodoItem({ id, text, completed, onToggle }: TodoItemProps) {
  return <li onClick={() => onToggle(id)}>{text}</li>;
}
```

Two directions of flow:
- **Data down** — `text`, `completed`, `id`.
- **Events up** — `onToggle` is a function *given* by the parent; the child
  just calls it. The child never touches the parent's state directly.

## 3. `useState`

```tsx
const [count, setCount] = useState(0);
```

- Returns a `[value, setterFunction]` pair.
- Calling the setter triggers a re-render with the new value.
- Prefer the **functional updater** form when the new value depends on the
  old one, to avoid stale-state bugs:

```tsx
setCount((prev) => prev + 1);   // safe
setCount(count + 1);            // can be stale if batched with other updates
```

- State updates are **asynchronous** — `count` inside the same function call
  won't reflect the update immediately.

## 4. `useEffect`

```tsx
useEffect(() => {
  // side effect code
  return () => {
    // optional cleanup, runs before the next effect / on unmount
  };
}, [dependencies]);
```

The dependency array controls when it runs:

 Dependency array             Runs                                      
-------------------       -------------------------------------------
 *omitted*                 after every render                        
 `[]`                     once, after the first render (mount only) 
 `[value]`                after mount, and again whenever `value` changes 

Used for anything that isn't pure rendering: `document.title`, `localStorage`,
network requests, timers, subscriptions.

Example (from `TodoApp.tsx`): one effect loads todos from `localStorage`
once on mount (`[]`), a second effect saves todos back every time the list
changes (`[todos]`).

## 5. Conditional rendering

Three common patterns, all used in this task's components:

```tsx
{count > 0 && <p>Positive</p>}                 // show/hide
{completed ? <s>{text}</s> : <span>{text}</span>} // either/or
{items.length === 0 ? <Empty /> : <List />}    // empty state vs. content
```

## 6. List rendering with keys

```tsx
{todos.map((todo) => (
  <TodoItem key={todo.id} {...todo} />
))}
```

- `.map()` turns an array of data into an array of elements.
- `key` must be **unique and stable** across re-renders (an id, not the
  array index — index keys break when items are reordered/deleted).
- The key isn't a prop the child receives; React uses it internally to
  match old elements to new ones during reconciliation.

## 7. Where each acceptance criterion lives

- **Functional components + props** → `App.tsx` → `TodoApp.tsx` → `TodoItem.tsx`
  (three-level prop chain: state lives in `TodoApp`, `TodoItem` is presentational).
- **`useState`/`useEffect` without reference** → written from understanding,
  commented inline in `Counter.tsx` and `TodoApp.tsx` rather than copy-pasted.
- **Conditional + list rendering with keys** → empty-state message, filter
  tabs, and `todos.map()` with `key={todo.id}` in `TodoApp.tsx`.
