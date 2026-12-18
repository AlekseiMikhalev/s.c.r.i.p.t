# 0002. Frontend stack and tooling

- Status: Accepted
- Date: 2026-12-18

## Context

The project started as a Vite + React prototype that rendered the approved mockups. We need a stack that holds up for a long-lived product UI with rich media and voice interaction, plus quality gates that keep humans and agents honest.

## Decision

- **Runtime:** React 19, React Router 8 (data router), lucide-react icons. Single-page app built by Vite 8.
- **Language:** TypeScript 6, strict, with `noUncheckedIndexedAccess`. Separate tsconfigs for app, tests and Node configs (`tsc -b`). Pinned below 6.1 until typescript-eslint supports newer versions.
- **Quality:** ESLint 9 flat config with type-aware `strictTypeChecked`, react-hooks, react-refresh and jsx-a11y `strict`; Prettier for formatting; knip for unused code and deps. Pinned to ESLint 9 until jsx-a11y supports 10.
- **Tests:** Vitest 5 + Testing Library + jsdom for units/components, with v8 coverage thresholds. Playwright on desktop and mobile Chromium with axe-core for e2e and accessibility.
- **Automation:** lefthook (format and lint staged files, Conventional Commits, typecheck and tests on push). GitHub Actions CI, CodeQL, dependency review and Dependabot.
- **Node:** 24 LTS (`.nvmrc`); `^22.22.2` also supported.

## Alternatives considered

- **Biome instead of ESLint + Prettier:** faster, but no type-aware rules and weaker a11y coverage. Revisit if lint time becomes a problem.
- **Next.js / Remix framework mode:** SSR adds little to an authenticated, media-heavy learner app. The React Router data router keeps a path open to framework mode later.
- **Tailwind:** fast to write, but the design is a bespoke cinematic visual language where tokens + CSS Modules keep markup readable. See 0003.

## Consequences

The strict lint and type settings slow down quick hacks, which is intended. The version pins need a periodic check (Dependabot ignore rules carry comments explaining them).
