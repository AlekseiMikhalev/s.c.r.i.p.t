import type { QueryClient } from '@tanstack/react-query';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router';
import { authRoutes } from '@/features/auth';
import { catalogRoutes } from '@/features/catalog';
import { episodeRoutes } from '@/features/episode';
import { learningRoutes } from '@/features/learning';
import { MOCKUPS_BASE, MockupViewer, screenManifest } from '@/features/mockup-viewer';
import { onboardingRoutes } from '@/features/onboarding';
import { paths } from '@/shared/lib/paths';
import { redirectIfSignedIn, requireOnboarded, requireSession } from './guards';
import { AppShell } from './layouts/AppShell';
import { RouteError } from './RouteError';
import { RouteFallback } from './RouteFallback';

/** Mockup screens already rebuilt as real routes; the rest are still served by the viewer. */
const BUILT_SCREENS: ReadonlySet<string> = new Set([
  '/',
  '/signin',
  '/onboarding',
  '/voice',
  '/home',
  '/explore',
  '/show',
  '/character',
  '/briefing',
  '/player',
  '/conversation',
  '/assist',
  '/decision',
  '/recap',
  '/vocabulary',
  '/progress',
]);

/** Screens not built yet, at their mockup paths. All of them are for signed-in learners. */
const placeholders: RouteObject[] = screenManifest
  .filter((screen) => !BUILT_SCREENS.has(screen.path))
  .map((screen) => ({ path: screen.path, element: <MockupViewer screenPath={screen.path} /> }));

/** The design reference: every approved mockup, in dev and mock builds only. */
const mockupRoutes: RouteObject[] =
  import.meta.env.DEV || __API_MOCKING__
    ? [{ path: `${MOCKUPS_BASE}/*`, element: <MockupViewer /> }]
    : [];

export function createRoutes(client: QueryClient): RouteObject[] {
  const episode = episodeRoutes(client);
  return [
    {
      errorElement: <RouteError />,
      hydrateFallbackElement: <RouteFallback />,
      children: [
        ...mockupRoutes,
        { loader: redirectIfSignedIn(client), children: authRoutes(client) },
        { loader: requireSession(client), children: onboardingRoutes(client) },
        {
          loader: requireOnboarded(client),
          children: [
            {
              element: <AppShell />,
              children: [...catalogRoutes(client), ...episode.inShell, ...learningRoutes(client)],
            },
            ...episode.immersive,
            ...placeholders,
          ],
        },
        { path: '*', element: <Navigate to={paths.home()} replace /> },
      ],
    },
  ];
}

/**
 * Creating a data router immediately runs the loaders of the current URL, so call this only once
 * the app is ready to serve requests (after the mock API has started, see main.tsx).
 */
export function createAppRouter(client: QueryClient) {
  return createBrowserRouter(createRoutes(client));
}
