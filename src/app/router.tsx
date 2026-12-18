import type { QueryClient } from '@tanstack/react-query';
import { createBrowserRouter, Navigate, type RouteObject, useParams } from 'react-router';
import { catalogRoutes } from '@/features/catalog';
import { MOCKUPS_BASE, MockupViewer, screenManifest } from '@/features/mockup-viewer';
import { paths } from '@/shared/lib/paths';
import { requireSession } from './guards';
import { AppShell } from './layouts/AppShell';
import { RouteError } from './RouteError';
import { RouteFallback } from './RouteFallback';

/** Mockup screens already rebuilt as real routes; the rest are still served by the viewer. */
const BUILT_SCREENS: ReadonlySet<string> = new Set(['/home', '/explore', '/show']);

/** Screens reachable without signing in. Everything else sits behind `requireSession`. */
const PUBLIC_SCREENS: ReadonlySet<string> = new Set(['/', '/signin']);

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

const placeholders = (isPublic: boolean): RouteObject[] =>
  screenManifest
    .filter((screen) => !BUILT_SCREENS.has(screen.path))
    .filter((screen) => PUBLIC_SCREENS.has(screen.path) === isPublic)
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
        ...placeholders(true),
        {
          loader: requireSession(client),
          children: [
            { element: <AppShell />, children: catalogRoutes(client) },
            ...placeholders(false),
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
