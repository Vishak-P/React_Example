// Uses useCallback to memoize functions.
import { useCallback } from 'react';

const memoizedFn = useCallback(() => {
  console.log("Function called");
}, []);
