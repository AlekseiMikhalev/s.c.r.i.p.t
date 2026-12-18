/**
 * Every in-app URL, built in one place so features can link to each other without importing each
 * other. Screens that are still mockups point at their mockup-viewer path until they are built.
 */
export type EpisodeStep = 'character' | 'briefing' | 'watch' | 'practice' | 'decide' | 'recap';

const id = (value: string) => encodeURIComponent(value);

export const paths = {
  welcome: () => '/',
  signIn: () => '/signin',
  home: () => '/home',
  explore: () => '/explore',
  show: (showId: string) => `/shows/${id(showId)}`,
  episode: (showId: string, episodeId: string, step: EpisodeStep) =>
    `/shows/${id(showId)}/episodes/${id(episodeId)}/${step}`,
  vocabulary: () => '/vocabulary',
  progress: () => '/progress',
  profile: () => '/profile',
  subscription: () => '/plan',
  activity: () => '/activity',
} as const;
