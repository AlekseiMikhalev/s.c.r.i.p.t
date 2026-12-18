import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';

/** Renders the given routes in an in-memory router, starting at `initialPath`. */
export function renderWithRouter(routes: RouteObject[], initialPath = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [initialPath] });
  return { user: userEvent.setup(), router, ...render(<RouterProvider router={router} />) };
}
