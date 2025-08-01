//Uses the useEffect hook for side effects like data fetching.
import { useEffect } from 'react';

function Timer() {
  useEffect(() => {
    console.log("Component Mounted");
  }, []);
  return <p>Timer Running...</p>;
}
