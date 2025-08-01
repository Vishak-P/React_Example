// Uses React.lazy and Suspense for dynamic import of components.
import React, { Suspense } from 'react';

const LazyComponent = React.lazy(() => import('./MyComponent'));

<Suspense fallback={<p>Loading...</p>}>
  <LazyComponent />
</Suspense>
