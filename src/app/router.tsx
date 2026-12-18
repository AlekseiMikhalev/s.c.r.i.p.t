import type { QueryClient } from '@tanstack/react-query';
import { createBrowserRouter, Navigate, type RouteObject, useParams } from 'react-router';
import { authRoutes } from '@/features/auth';
import { catalogRoutes } from '@/features/catalog';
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
]);

/** Mockup each episode step stands in for until the episode feature is built. */
const EPISODE_STEP_MOCKUPS: Readonly<Record<string, string>> = {
  character: '/character',
  briefing: '/briefing',
  watch: '/player',
  practice: '/conversation',
  decide: '/decision',
  recap: '/recap',
};

function EpisodeStepMockup() {
  const { step = '' } = useParams();
  const screen = EPISODE_STEP_MOCKUPS[step];
  return screen ? <MockupViewer screenPath={screen} /> : <Navigate to={paths.home()} replace />;
}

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
            { element: <AppShell />, children: catalogRoutes(client) },
            ...placeholders,
            {
              path: '/shows/:showId/episodes/:episodeId/:step',
              element: <EpisodeStepMockup />,
            },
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
