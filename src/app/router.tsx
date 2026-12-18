import { createBrowserRouter, Navigate } from 'react-router';
import { DEFAULT_SCREEN_PATH, MockupViewer, screenManifest } from '@/features/mockup-viewer';

export const routes = [
  ...screenManifest.map((screen) => ({ path: screen.path, element: <MockupViewer /> })),
  { path: '*', element: <Navigate to={DEFAULT_SCREEN_PATH} replace /> },
];

export const router = createBrowserRouter(routes);
