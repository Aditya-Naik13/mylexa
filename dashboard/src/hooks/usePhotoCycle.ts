import { useEffect, useState } from 'react';

// Advances an index into a photo list on a timer. Deliberately unaware of
// crossfade/animation mechanics — PhotoBackground owns how the transition looks.
export function usePhotoCycle(count: number, intervalMs: number): number {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => {
      setIndex(i => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [count, intervalMs]);

  return index;
}
