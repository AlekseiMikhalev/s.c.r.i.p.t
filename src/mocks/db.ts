import catalogSeed from './data/catalog.json';
import sessionSeed from './data/session.json';

/**
 * In-memory state of the mock backend, seeded from the JSON fixtures in `./data`.
 * Handlers read and mutate it, so a mutation (e.g. sign-out) is visible to later requests.
 * The fixtures' shapes are checked against the app's zod schemas by contract tests.
 */
function seed() {
  return {
    session: { user: structuredClone(sessionSeed.user) as typeof sessionSeed.user | null },
    catalog: {
      shows: catalogSeed.shows,
      learner: catalogSeed.learner,
      recommended: catalogSeed.recommended,
      continueWatching: catalogSeed.continueWatching as typeof catalogSeed.continueWatching | null,
      /** `<showId>/<episodeId>` → progress 0..1. */
      progress: new Map(Object.entries(catalogSeed.progress)),
      learningList: new Set(catalogSeed.learningList),
    },
    activity: { unreadCount: 2 },
  };
}

export const db = seed();

/** Restores the seed state; tests call it after each test. */
export function resetDb(): void {
  Object.assign(db, seed());
}
