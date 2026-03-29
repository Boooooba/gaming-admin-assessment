import { RouterProvider } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { Providers } from './app/providers';
import { router } from './app/router';
import { ErrorFallback } from './shared/ui/components/ErrorFallback';

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={({ error, resetErrorBoundary }) => (
        <ErrorFallback error={error} onReset={resetErrorBoundary} />
      )}
    >
      <Providers>
        <RouterProvider router={router} />
      </Providers>
    </ErrorBoundary>
  );
}

export default App;
