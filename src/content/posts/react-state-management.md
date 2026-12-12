---
title: 'State management in React: From Flux and Redux to Zustand and Recoil'
description: A practical tour of state management in React, where these tools came from, what they solve, and when they make sense.
date: 2026-12-12
tags: [React, state management, Redux, Zustand]
categories: [React]
lang: en
---

_A beginner-friendly guide, from the problems state management solves to why each tool showed up._

## Introduction

If you’re new to React, `useState` is usually enough to keep data inside a component. But as an app grows, a few questions start coming up: where should data live when several components need it? How do we figure out what changed, when it changed, and why?

In this article, I’ll go through a few state management tools, from Flux and Redux to Redux Toolkit, Zustand, and Recoil. We’ll look at where each one came from, the idea behind it, and how they differ.

## 1. Where does the problem start?

### Passing props through several layers

Say `user` lives in the `App` component, but `Avatar`, five levels down, also needs it:

```
App
 └─ Layout
     └─ Sidebar
         └─ Profile
             └─ Avatar   ← needs user here
```

To get `user` to `Avatar`, you have to pass it through every component in between, even though those components don’t use it themselves. That’s called **prop drilling**.

### Two distant components need the same data

Imagine `ProductList` needs to add a product to the cart, while `Header` shows the number of items in it. These components aren’t direct parent and child. So where should the cart state live?

### Changes get harder to follow

When several pieces of state depend on each other and can change from different places, it gets harder to answer: “Why is the value like this now?”

That’s usually when we start looking for a shared place to keep state, where components can read it and where we can follow its changes.

## 2. Flux: the idea starts here

**Flux** is an architecture pattern, not a library. Facebook introduced it around 2014. They were running into problems with MVC architectures, where data could flow in several directions and models and views updated one another in confusing chains. One well-known bug was the wrong unread message count. It was almost impossible to trace what caused it.

Flux addresses this with a **one-way data flow**:

```
Action → Dispatcher → Store → View
   ▲                            │
   └────────────────────────────┘
       (user acts → new Action)
```

The main parts of Flux are:

- **Action:** an object that says what happened.
- **Dispatcher:** a central hub that actions pass through, with Stores registered to it.
- **Store:** a place for state and the logic that changes it. The original Flux can have several Stores.
- **View:** UI components that listen to Stores and render again when they change.

The key rule is that a View doesn’t change a Store directly. Everything starts with an Action, which makes changes easier to follow.

## 3. Redux: Flux with fewer moving parts and stricter rules

Redux was inspired by Flux, but it isn’t a direct implementation of it. It has three main principles:

1. **One source of truth:** the app’s state lives in one object tree inside a Store.
2. **State is read-only:** to change it, we dispatch an action.
3. **A pure function changes state:** this function is called a **reducer**. It gets the previous state and an action, then returns the next state.

### Redux parts

```js
// Action
{ type: 'counter/incremented', payload: 1 }

// Reducer (a pure function; it doesn't mutate the old state)
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case 'counter/incremented':
      return { value: state.value + 1 };
    case 'counter/decremented':
      return { value: state.value - 1 };
    default:
      return state;
  }
}

// Store and dispatch
const store = createStore(counterReducer);
store.dispatch({ type: 'counter/incremented' });
```

A reducer shouldn’t change the previous state in place. It should return a new object. Redux can then compare references to tell whether something changed.

### How are original Flux and Redux different?

| Feature            | Flux (Facebook)                                   | Redux                              |
| ------------------ | ------------------------------------------------- | ---------------------------------- |
| Number of Stores   | Several Stores                                    | One Store                          |
| Dispatcher         | A separate central hub                            | None; `dispatch` is a Store method |
| How state changes  | Each Store has its own logic and can mutate state | Only pure reducers                 |
| Store dependencies | Stores could depend on each other with `waitFor`  | One Store avoids this complexity   |

As a result, changes in Redux are more predictable, and reducer tests are simpler too. Redux DevTools also supports time travel, so you can inspect state changes step by step.

## 4. Redux Toolkit: Redux with less hassle

Plain Redux came with a lot of boilerplate. You had to define action types and action creators by hand, write immutable reducers, and configure the Store and middleware separately. Forgetting a spread in a reducer could also create a subtle bug.

That’s why the Redux team built **Redux Toolkit (RTK)**. Today, RTK is the official, recommended way to write Redux.

### `configureStore`

This replaces `createStore` and sets up thunk and Redux DevTools for you:

```js
const store = configureStore({
  reducer: { todos: todosReducer, counter: counterReducer },
});
```

### `createSlice`: the main part of RTK

`createSlice` creates action types, action creators, and a reducer together. It uses **Immer**, so you can write code as if you were changing state directly, while the actual update stays immutable behind the scenes:

```js
const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: {
    added: (state, action) => {
      state.push({ id: action.payload.id, text: action.payload.text, done: false });
    },
    toggled: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
  },
});

export const { added, toggled } = todosSlice.actions;
export default todosSlice.reducer;
```

### `createAsyncThunk`

This is useful for async work such as API requests. It creates `pending`, `fulfilled`, and `rejected` actions, so you don’t have to manage loading and error states from scratch:

```js
export const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  const response = await fetch('/api/todos');
  return response.json();
});
```

### Using Redux in React

```jsx
function TodoList() {
  const todos = useSelector((state) => state.todos); // read from the store
  const dispatch = useDispatch(); // send an action

  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id} onClick={() => dispatch(toggled(todo.id))}>
          {todo.text} {todo.done ? '✅' : ''}
        </div>
      ))}
    </div>
  );
}
```

`useSelector` tells Redux which part of the Store you need. If that part changes, the component renders again. This lets a component at any depth access data without prop drilling.

## 5. Zustand: can we make this simpler?

Even with RTK, a simple task can need a fair bit of setup:

- **A lot of setup for a small task:** even for something like opening a modal, you may need a slice, `configureStore`, a `<Provider>`, `useSelector`, and `useDispatch`.
- **More concepts to learn:** actions, reducers, dispatch, selectors, Immer, and middleware.
- **Extra renders:** if a selector isn’t specific enough, a component may render again when it doesn’t need to.
- **A required Provider:** using state outside the React tree is harder.

**Zustand** means “state” in German. Its idea is to keep state management as simple as possible. There’s no Provider, action, reducer, or dispatch:

```js
import { create } from 'zustand';

const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

function Counter() {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  return <button onClick={increment}>{count}</button>;
}
```

### Does Zustand count as Flux?

Not exactly. In Zustand, state still changes through a controlled path, `set`, and components listen to the Store. But the other parts of Flux are gone:

| Flux/Redux concept                                  | In Zustand                     |
| --------------------------------------------------- | ------------------------------ |
| Action with `{type, payload}`                       | None; call a function directly |
| Reducer                                             | None; just `set`               |
| Dispatcher                                          | None                           |
| Required Provider                                   | None; import the hook          |
| Separating “what happened” from “how state changes” | Not part of the model          |

```
Flux (more moving parts, several Stores + Dispatcher)
   ▼
Redux (one Store + pure Reducer + Action)
   ▼
Zustand (one Store + set function)
```

## 6. How does rendering work?

To understand rendering in Redux and Zustand, keep this in mind:

> A component renders again when **the value returned by its selector** changes, not every time any part of the state changes.

Imagine a Store with three pieces of state, `count`, `name`, and `theme`, and these four components:

- **CounterDisplay** selects only `state.count`.
- **UserCard** selects only `state.name`.
- **ThemeIndicator** selects only `state.theme`.
- **DebugPanel** selects the whole state.

Here’s what happens:

- If `count` changes, only CounterDisplay and DebugPanel render again.
- If `name` changes, only UserCard and DebugPanel render again.
- If `theme` changes, only ThemeIndicator and DebugPanel render again.

```js
// Renders again only when count changes
const count = useCounterStore((state) => state.count);

// Renders again on every store change
const wholeState = useCounterStore((state) => state);
```

So if a selector is too broad, like DebugPanel’s, the component renders on every Store change, even when that change has nothing to do with it. That’s why **writing specific selectors** is one of the main ways to keep rendering under control in Redux and Zustand.

## 7. Recoil: the atomic model

### The Context API problem

React has the Context API, which can solve prop drilling. But it has a few limits:

1. A change can make the tree under a Provider render again. There’s no built-in way to render only when, for example, `name` changes.
2. With several separate pieces of state, you may end up nesting several Providers. This is often called Provider Hell.
3. It doesn’t include built-in tools for dynamic and async state.

### Recoil’s approach

Facebook introduced Recoil around 2020. Instead of keeping everything in one large object, it splits state into small, independent pieces called **atoms**:

```js
const counterState = atom({
  key: 'counterState', // must be unique across the app
  default: 0,
});

function Counter() {
  const [count, setCount] = useRecoilState(counterState);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

A component listening to an atom renders again only when that atom changes.

A **selector** is a value derived from one or more atoms. Components can subscribe to it, and its result is cached. It can also be async and work with Suspense:

```js
const doubledCountState = selector({
  key: 'doubledCountState',
  get: ({ get }) => get(counterState) * 2,
});

const userQuery = selector({
  key: 'userQuery',
  get: async ({ get }) => {
    const id = get(userIdState);
    const response = await fetch(`/api/users/${id}`);
    return response.json();
  },
});
```

### Does Recoil count as Flux?

No. Recoil is easier to think of as a **dependency graph**: atoms are the inputs, and selectors are formulas that derive values from them, like in a spreadsheet. There are no Actions, Reducers, or Dispatcher in Recoil.

### Recoil today

According to the sources reviewed, **Meta archived the Recoil repository in early 2025**, and there haven’t been meaningful new releases since. **Jotai** follows a similar atomic model. It doesn’t need manual `key`s and is more compatible with React 19, so it’s a better choice for a new project.

Reasons mentioned for Recoil being set aside include slower development, some complexity in its API (including managing unique keys), and a shift in Meta’s focus.

## 8. A quick comparison

| Feature          | Redux Toolkit                    | Zustand                 | Recoil                              |
| ---------------- | -------------------------------- | ----------------------- | ----------------------------------- |
| Mental model     | Central Store + Actions/Reducers | Simple Store with `set` | Network of atoms and selectors      |
| Render control   | Specific selectors               | Specific selectors      | Automatic; each atom is independent |
| Async            | `createAsyncThunk`               | Manual                  | Async selectors with Suspense       |
| Provider         | Required (`<Provider>`)          | Not required            | Required (`<RecoilRoot>`)           |
| Relation to Flux | A simpler take on Flux           | Keeps the Store idea    | Mostly unrelated                    |
| Status           | Active and widely used           | Active and growing      | Archived; Jotai is an alternative   |

### Which one should you pick?

- If state belongs to one component or a few nearby children, plain `useState` or `useReducer` is enough.
- If distant components need the same data and the app is small, Context API or Zustand can work.
- If the app is large, state is interconnected, the team is large, and you need detailed debugging: **Redux Toolkit**.
- If the project is small or medium and you want to move quickly: **Zustand**.
- If you like the atomic model: **Jotai**, rather than Recoil.

To sum up the path: Flux introduced one-way data flow, Redux made it more predictable, RTK cut down the boilerplate, Zustand made state management simpler, and Recoil and Jotai explored the atom model. There isn’t one best choice for every project. It depends on the project’s size, the team, and how much structure you need.
