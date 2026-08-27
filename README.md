# Hooks Task — Counter & To-Do App

Small React + TypeScript app built to satisfy the internship task:
functional components, correct prop passing, `useState`/`useEffect`,
conditional rendering, and list rendering with keys.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Use the tabs at the top to switch
between the Counter and the To-Do app.

## Structure

```
src/
  App.tsx               top-level component, tab switching (conditional rendering)
  components/
    Counter.tsx          useState + useEffect (document.title side effect)
    TodoApp.tsx           useState + useEffect (localStorage), list rendering w/ keys
    TodoItem.tsx           child component, receives all data via props
NOTES.md                  concept notes / write-up for each acceptance criterion
```

## Acceptance criteria checklist

- [x] Builds functional components and passes props correctly
      (`TodoApp` → `TodoItem`, data down / handlers up)
- [x] Uses `useState` and `useEffect` without reference
      (see inline comments explaining each hook's purpose)
- [x] Handles conditional rendering and list rendering with keys
      (empty states, filter tabs, `todos.map(...)` with `key={todo.id}`)
