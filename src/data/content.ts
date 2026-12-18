export const learner = { name: 'Emma', level: 'A1–A2', language: 'Spanish · Spain', streak: 6, minutes: 84 };
export const episodes = [
  { title: 'El proyecto', subtitle: 'A secret worth sharing', length: '12 min', level: 'A1–A2', image: '/images/alba-portrait.jpg', progress: 68 },
  { title: 'Una visita inesperada', subtitle: 'An afternoon in Granada', length: '14 min', level: 'A2', image: '/images/granada-hero.jpg', progress: 0 },
  { title: 'La decisión', subtitle: 'Every choice has a story', length: '11 min', level: 'A1–A2', image: '/images/player-scene.jpg', progress: 0 },
];
export const navGroups = [
  { label: 'DISCOVER', items: [{ label: 'Home', path: '/home', icon: 'home' }, { label: 'Explore', path: '/explore', icon: 'compass' }] },
  { label: 'YOUR JOURNEY', items: [{ label: 'My Learning', path: '/learning', icon: 'book-open' }, { label: 'Progress', path: '/progress', icon: 'chart' }] },
];
export const screens = [
  ['Welcome','/','Landing and product introduction'],['Sign in','/signin','Authentication'],['Language profile','/onboarding','Learning setup'],['Voice assessment','/voice','Optional speaking baseline'],['Home','/home','Learner dashboard'],['Explore','/explore','Story catalogue'],['Show details','/show','Series and episode detail'],['Character selection','/character','Choose your role'],['Episode briefing','/briefing','Prepare for the scene'],['Cinematic player','/player','Immersive episode playback'],['Conversation','/conversation','First-person voice interaction'],['Learning assistance','/assist','Progressive contextual help'],['Narrative decision','/decision','Meaningful story choice'],['Episode recap','/recap','Learning feedback'],['Vocabulary review','/vocabulary','Active recall and spaced repetition'],['Progress','/progress','Skill development'],['Profile & settings','/profile','Learner preferences'],['Subscription','/plan','Plan and usage'],['Notifications','/activity','Activity and updates']
] as const;
