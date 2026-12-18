---
name: frontend-review
description: Senior frontend review of the current diff or a PR against this repo's architecture and quality bar (architecture boundaries, React correctness, a11y, performance, tests). Use when asked to review changes, before opening a PR, or after finishing a sizeable feature.
---

# Frontend review

Review `git diff main...HEAD` (or the given PR/paths). Read changed files fully, not just the hunks. Report findings by severity: **blocker**, **should fix**, **nit**. Each finding has a file:line, the concrete failure scenario and a suggested fix. Skip anything lint or Prettier already enforces.

## Checklist

**Architecture**

- Feature code lives in `src/features/<name>/` and is consumed only through its `index.ts`. `src/shared/` never imports from features. `src/app/` is the only composition root.
- No new global CSS outside `src/styles/`. Components use CSS Modules and tokens, with no raw brand hex values.
- New patterns, libraries or cross-cutting concerns have an ADR in `docs/adr/`.

**React correctness**

- Effects: correct dependencies, cleanups for listeners/timers/subscriptions, no state derivation that belongs in render.
- Stale closures in event handlers and async work, and races between navigation and state updates.
- Keys are stable ids, never array indices for dynamic lists.
- No component definitions inside components, and no unnecessary state (derive it instead).

**Accessibility (WCAG 2.2 AA)**

- Semantic elements, labelled controls, a logical heading order, visible focus and full keyboard operation.
- Images have correct `alt`, colour contrast is sufficient, and motion respects reduced-motion.

**Performance**

- Large images are sized and lazy-loaded below the fold. Route-level code splitting goes in once screens get heavy.
- No new heavy dependency for something small; check bundle impact (`npm run build` output).

**Tests**

- New behaviour has tests that would fail without the change. Queries go by role/name.
- E2E for new user journeys includes an axe scan. No retries/sleeps hiding races.

**Security & privacy**

- No `dangerouslySetInnerHTML` without sanitising, and no secrets or tokens in client code.
- Only `VITE_`-prefixed env vars, and only non-secret ones. Learner data (voice, progress) is never logged.

End with a one-paragraph verdict: ready, ready after fixes, or needs rework.
