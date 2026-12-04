---
title: React Hooks And Context
date: '2021-05-06'
spoiler: Over Redux and React Hooks
cta: 'react'
---

To use React hooks your React dependency must be at least 16.8.
You can write your own hooks, and React also ships built-in ones: **useState**, **useEffect**, and more.

* Hooks must not be called from loops or conditionals like `if`.
* Hooks must only be called from React function components or from your own custom hooks. They must not be called from plain JavaScript.

## useState
````
import React, { useState } from 'react';

function Example() {
  // Declare a new state variable, which we'll call "count"
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

````

* **useState** is a hook and returns a pair. The first value is the current state, the second is the function that sets it.
* Before hooks, function components could not have state; now they can.
* If we are using React hooks, we no longer need to use React class components.
* And since we can do everything with function components, we neither can nor need to use `this`.

Without hooks, in a class component, the code above would look like this:
````
class Example extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  render() {
    return (
      <div>
        <p>You clicked {this.state.count} times</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Click me
        </button>
      </div>
    );
  }
}
````

* `this.state.count` => `count`
* `this.setState({ count: this.state.count + 1 })` => `setCount(count + 1)`



## useEffect

Mutations, subscriptions, timers, logging, and other side effects do not belong in the render phase of a function component.

````
import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Similar to componentDidMount and componentDidUpdate:
  useEffect(() => {
    // Lets us change the document title from here
    document.title = `You clicked ${count} times`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}

````

* `useEffect` runs after every completed render.
* Its purpose is to apply side effects after render.
* If `useEffect` returns a function, React runs that function when the component unmounts from the DOM, and also before the next `useEffect` runs.

````
function FriendStatusWithCounter(props) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    document.title = `You clicked ${count} times`;
  });

  const [isOnline, setIsOnline] = useState(null);
  useEffect(() => {
    function handleStatusChange(status) {
      setIsOnline(status.isOnline);
    }

    ChatAPI.subscribeToFriendStatus(props.friend.id, handleStatusChange);
    return () => {
      ChatAPI.unsubscribeFromFriendStatus(props.friend.id, handleStatusChange);
    };
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
      isOnline ? 'Online' : 'Offline';
    </div>
  );
}

````

* The sequence showing when the `useEffect` return runs on unmount is below.
````
// Mount with { friend: { id: 100 } } props
ChatAPI.subscribeToFriendStatus(100, handleStatusChange);     // Run first effect

// Update with { friend: { id: 200 } } props
ChatAPI.unsubscribeFromFriendStatus(100, handleStatusChange); // Clean up previous effect
ChatAPI.subscribeToFriendStatus(200, handleStatusChange);     // Run next effect
````

If we don't want the effect to run on every re-render, we pass a second parameter:

````
useEffect(() => {
  document.title = `You clicked ${count} times`;
}, [count]); // Only re-run the effect if count changes
````

* With ``npm install eslint-plugin-react-hooks --save-dev`` you can lint that hooks are only called from function components and other hooks.

* `useState`'s initializer only runs on the first render.
* For heavy computations, use lazy initial state:

````
const [state, setState] = useState(() => {
  const initialState = someExpensiveComputation(props);
  return initialState;
});
````

## useContext
* Lets nested components read values from a context.
````
const themes = {
  light: {
    foreground: "#000000",
    background: "#eeeeee"
  },
  dark: {
    foreground: "#ffffff",
    background: "#222222"
  }
};

const ThemeContext = React.createContext(themes.light);

function App() {
  return (
    <ThemeContext.Provider value={themes.dark}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar(props) {
  return (
    <div>
      <ThemedButton />
    </div>
  );
}

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      I am styled by theme context!
    </button>
  );
}
````
## useReducer
* An alternative to `useState`.
* Preferable to `useState` when the state logic is complex.

The signature is:
``const [state, dispatch] = useReducer(reducer, initialArg, init);``
* No need to send a callback — it returns a `dispatch` method instead.

A basic example:
````
const initialState = {count: 0};

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {count: state.count + 1};
    case 'decrement':
      return {count: state.count - 1};
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({type: 'decrement'})}>-</button>
      <button onClick={() => dispatch({type: 'increment'})}>+</button>
    </>
  );
}
````

* If computing the initial state is expensive, you can do it like this:
````
function init(initialCount) {
  return {count: initialCount};
}
````
