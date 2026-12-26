import { useEffect, useRef, useState } from 'react';

/** Counts down once per second and calls onDone at zero. Unmounting cancels it. */
export function useCountdown(seconds, onDone) {
  const [left, setLeft] = useState(seconds);
  const latestOnDone = useRef(onDone);

  useEffect(() => {
    latestOnDone.current = onDone;
  });

  useEffect(() => {
    if (left <= 0) {
      latestOnDone.current();
      return undefined;
    }
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);

  return left;
}
