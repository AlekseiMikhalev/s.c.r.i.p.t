import { describe, expect, it } from 'vitest';
import { learner, navGroups, screens } from './content';

describe('Learner Studio product map', () => {
  it('keeps the approved 19-screen learner experience represented', () => {
    expect(screens).toHaveLength(19);
    expect(screens.map(([, path]) => path)).toContain('/conversation');
    expect(screens.map(([, path]) => path)).toContain('/recap');
  });

  it('uses one consistent demo learner profile', () => {
    expect(learner).toMatchObject({ name: 'Emma', level: 'A1–A2', language: 'Spanish · Spain' });
  });

  it('keeps the primary navigation limited to four destinations', () => {
    expect(navGroups.flatMap(group => group.items)).toHaveLength(4);
  });
});
