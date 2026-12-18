import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { routes } from '@/app/router';
import { renderWithRouter } from '@/test/render';

describe('MockupViewer', () => {
  it('renders the mockup for the current route', () => {
    renderWithRouter(routes, '/home');

    expect(screen.getByRole('main', { name: 'Home, screen 5 of 19' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /^Home —/ })).toHaveAttribute(
      'src',
      '/images/mockups/05-home.webp',
    );
    expect(screen.getByText('05 / 19')).toBeInTheDocument();
  });

  it('navigates with the previous and next buttons', async () => {
    const { user, router } = renderWithRouter(routes, '/home');

    await user.click(screen.getByRole('button', { name: 'Next screen' }));
    expect(router.state.location.pathname).toBe('/explore');

    await user.click(screen.getByRole('button', { name: 'Previous screen' }));
    expect(router.state.location.pathname).toBe('/home');
  });

  it('disables navigation past either end of the flow', () => {
    renderWithRouter(routes, '/');
    expect(screen.getByRole('button', { name: 'Previous screen' })).toBeDisabled();
  });

  it('disables next on the last screen', () => {
    renderWithRouter(routes, '/activity');
    expect(screen.getByRole('button', { name: 'Next screen' })).toBeDisabled();
  });

  it('navigates with the arrow keys', async () => {
    const { user, router } = renderWithRouter(routes, '/home');

    await user.keyboard('{ArrowRight}');
    expect(router.state.location.pathname).toBe('/explore');

    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(router.state.location.pathname).toBe('/voice');
  });

  it('moves exactly one screen per key press, even when pressed rapidly', async () => {
    const { user, router } = renderWithRouter(routes, '/home');

    await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}{ArrowLeft}');
    expect(router.state.location.pathname).toBe('/show'); // 05 → 08 → 07
  });

  it('ignores arrow keys with modifiers held', async () => {
    const { user, router } = renderWithRouter(routes, '/home');

    await user.keyboard('{Alt>}{ArrowRight}{/Alt}');
    expect(router.state.location.pathname).toBe('/home');
  });

  it('jumps to a screen chosen in the picker', async () => {
    const { user, router } = renderWithRouter(routes, '/home');

    await user.selectOptions(screen.getByRole('combobox', { name: 'Choose screen' }), '/recap');
    expect(router.state.location.pathname).toBe('/recap');
  });

  it('redirects unknown routes to Home', () => {
    const { router } = renderWithRouter(routes, '/does-not-exist');
    expect(router.state.location.pathname).toBe('/home');
  });
});
