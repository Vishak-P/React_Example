const LazyComponent = React.lazy(() => import('./HeavyComponent'));

<Suspense fallback={<p>Loading...</p>}>
  <LazyComponent />
</Suspense>
