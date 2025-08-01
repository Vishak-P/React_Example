// Like useEffect, but runs synchronously after all DOM mutations.
import { useLayoutEffect } from 'react';

useLayoutEffect(() => {
  console.log("Runs before screen paints");
}, []);
