// Uses useMemo to memoize computed values.
import { useMemo } from 'react';

const expensiveValue = useMemo(() => {
  return computeExpensiveStuff(a, b);
}, [a, b]);
