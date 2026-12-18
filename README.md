# S.C.R.I.P.T. Learner Studio

React + TypeScript + Vite shell for reviewing the 19 approved S.C.R.I.P.T. Learner Studio screen designs.

## Run locally

```bash
npm install
npm run dev
```

## Screen navigation

Each approved design is available at its original route. Use the bottom screen selector, previous/next arrows, or the left/right arrow keys.

| # | Screen | Route |
|---:|---|---|
| 01 | Welcome | `/` |
| 02 | Sign in | `/signin` |
| 03 | Language profile | `/onboarding` |
| 04 | Voice assessment | `/voice` |
| 05 | Home | `/home` |
| 06 | Explore catalog | `/explore` |
| 07 | Show details | `/show` |
| 08 | Character selection | `/character` |
| 09 | Episode briefing | `/briefing` |
| 10 | Cinematic player | `/player` |
| 11 | Interactive conversation | `/conversation` |
| 12 | Learning assistance | `/assist` |
| 13 | Narrative decision | `/decision` |
| 14 | Episode recap | `/recap` |
| 15 | Vocabulary review | `/vocabulary` |
| 16 | Learning progress | `/progress` |
| 17 | Profile & settings | `/profile` |
| 18 | Subscription & usage | `/plan` |
| 19 | Notifications & activity | `/activity` |

## Verification

```bash
npm run verify:mockups
npm test
npm run build
```

`verify:mockups` checks the 19-route manifest and confirms every local image exists. The Vitest suite checks the manifest contract.

## Important scope note

The 19 approved mockups are rendered as optimized local WebP images to preserve the approved visual designs exactly. This is a visual-review build, not yet the interactive production UI: controls depicted inside the mockup images are not live React controls. Only screen navigation is functional. The next implementation phase should rebuild each design as responsive React components and connect the real player, voice, learning, account and billing workflows.
