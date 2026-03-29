import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { FeatureLayout } from './layouts/FeatureLayout';
import { featureRegistry } from './featureRegistry';
import { lazy, Suspense } from 'react';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';

const HomePage = lazy(() =>
  import('@/pages/home/ui/HomePage').then((m) => ({ default: m.HomePage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/not-found/ui/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        handle: { crumb: 'Dashboard' },
        element: (
          <Suspense fallback={<LoadingSkeleton variant="page" />}>
            <HomePage />
          </Suspense>
        ),
      },
      ...featureRegistry.map((feature) => ({
        path: feature.path,
        element: <FeatureLayout featureName={feature.label} />,
        handle: { crumb: feature.label },
        children: feature.routes,
      })),
      {
        path: '*',
        element: (
          <Suspense fallback={<LoadingSkeleton variant="page" />}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
]);
