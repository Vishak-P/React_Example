// Uses React.memo to avoid unnecessary re-renders.
import { useState } from 'react';

function useCounter() {
  const [count, setCount] = useState(0);
  return [count, () => setCount(count + 1)];
}

function Counter() {
  const [count, increment] = useCounter();
  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>Add</button>
    </>
  );
}
