import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { ErrorFallback } from '@/shared/ui/components/ErrorFallback';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';

interface Props {
  featureName: string;
}

export function FeatureLayout({ featureName }: Props) {
  return (
    <ErrorBoundary
      FallbackComponent={({ error, resetErrorBoundary }) => (
        <ErrorFallback
          error={error}
          onReset={resetErrorBoundary}
          context={featureName}
        />
      )}
    >
      <Suspense fallback={<LoadingSkeleton variant="page" />}>
        <Outlet />
      </Suspense>
    </ErrorBoundary>
  );
}
