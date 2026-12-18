import { describe, expect, it } from 'vitest';
import { screenManifest } from './screenManifest';

describe('approved screen mockup manifest', () => {
  it('maps all 19 approved screens to unique routes and local image assets', () => {
    expect(screenManifest).toHaveLength(19);
    expect(new Set(screenManifest.map((screen) => screen.path)).size).toBe(19);
    expect(new Set(screenManifest.map((screen) => screen.image)).size).toBe(19);
    for (const screen of screenManifest) {
      expect(screen.image).toMatch(/^\/images\/mockups\/[a-z0-9-]+\.webp$/);
    }
  });

  it('keeps the approved story and learner progression in the screen labels', () => {
    expect(screenManifest.find((screen) => screen.path === '/home')?.title).toBe('Home');
    expect(screenManifest.find((screen) => screen.path === '/briefing')?.title).toBe('Episode briefing');
    expect(screenManifest.find((screen) => screen.path === '/activity')?.title).toBe('Notifications & activity');
  });
});
