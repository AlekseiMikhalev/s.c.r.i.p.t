import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { screenManifest } from '../src/features/mockup-viewer/screenManifest';

test.describe('mockup viewer', () => {
  for (const screen of screenManifest) {
    test(`renders ${screen.title} at ${screen.path}`, async ({ page }) => {
      await page.goto(screen.path);
      const image = page.getByRole('img', { name: `${screen.title} — ${screen.description}` });
      await expect(image).toBeVisible();
      // The image must actually decode — catches missing or corrupt assets in the production build.
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0);
    });
  }

  test('walks the flow with the keyboard', async ({ page }) => {
    await page.goto('/home');
    // Wait for React to mount (and attach the key listener) before pressing keys.
    await expect(page.getByRole('main', { name: /^Home, screen 5/ })).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/\/explore$/);
    await page.keyboard.press('ArrowLeft');
    await expect(page).toHaveURL(/\/home$/);
  });

  test('redirects unknown routes to Home', async ({ page }) => {
    await page.goto('/nope');
    await expect(page).toHaveURL(/\/home$/);
  });

  test('has no detectable accessibility violations', async ({ page }) => {
    await page.goto('/home');
    await expect(page.getByRole('main')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
