# Architecture

## Product shape

The learner journey across the 19 approved screens:

1. **Onboarding:** Welcome → Sign in → Language profile → Voice assessment
2. **Discovery:** Home → Explore → Show details
3. **Episode loop:** Character selection → Briefing → Cinematic player ⇄ Interactive conversation ⇄ Learning assistance → Narrative decision → Recap
4. **Retention:** Vocabulary review → Learning progress → Notifications & activity
5. **Account:** Profile & settings → Subscription & usage

Two layout families come out of this:

- **App shell:** sidebar/topbar for dashboard-like screens (Home, Explore, Progress, Vocabulary, Profile, Plan, Activity).
- **Immersive:** full-bleed, distraction-free screens (Player, Conversation, Assist, Decision, and the onboarding flows).

Both will be layout routes in the router, so screens don't decide their own chrome.

## Module structure

```
app/  ──▶  features/*  ──▶  shared/*  ──▶  styles/tokens
```

Dependencies only point right. Features don't import each other's internals, only their `index.ts`. Cross-feature composition happens in `app/` (routes, layouts, providers).

Planned features, created as screens are built: `onboarding`, `catalog` (home/explore/show), `episode` (briefing/player/conversation/assist/decision/recap), `vocabulary`, `progress`, `account` (profile/plan), `activity`, and the temporary `mockup-viewer`.

## Cross-cutting concerns

| Concern       | Today                                                                                  | Direction                                                                                       |
| ------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Routing       | React Router 8 data router, routes from the manifest                                   | Layout routes per shell, lazy route modules                                                     |
| Styling       | CSS Modules + tokens                                                                   | Grow tokens from the mockups; shared primitives in `shared/ui`                                  |
| Data          | Static manifest                                                                        | Typed fixtures per feature → API client + server-state cache (ADR when the API contract exists) |
| Testing       | Vitest/RTL units, Playwright e2e + axe on 2 viewports                                  | Visual regression against the mockups once screens are real                                     |
| Quality gates | Prettier, type-aware ESLint, tsc, knip, coverage thresholds, CodeQL, dependency review | Bundle-size budget once real screens land                                                       |

## Open decisions

These need an ADR before the work that depends on them:

- **Fonts:** the design uses DM Sans and Playfair Display, which are not yet loaded. Self-host them (privacy, performance) or use a CDN.
- **Server state / API client:** blocked on the backend contract.
- **Auth:** provider and session model (needed before Sign in is real).
- **Media:** video streaming format and player library for the cinematic player; audio capture and streaming for voice conversation.
- **i18n:** the UI language vs. the target language being learned. Copy must be externalised before the content grows.
- **Hosting & environments:** where previews and production deploy. CI already builds the `dist` artifact.
