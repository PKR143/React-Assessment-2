import React, { useState } from "react";

export default function CounterApp(){
  const [count, setCount] = useState(0);

  function increment(){
    setCount(count + 1)
  }

  function decrement() {
    // Prevent going below 0
    if (count > 0) {
      setCount(count - 1)
    }
  }

  function reset(){
    setCount(0)
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Counter: {count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}