import { useState } from 'react';

/**
 * useCounter - Custom Hook
 * Gestiona un contador con operaciones comunes
 */
export function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);
  const set = (value) => setCount(value);

  return { count, increment, decrement, reset, set };
}

export default useCounter;
