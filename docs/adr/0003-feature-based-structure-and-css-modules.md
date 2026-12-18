# 0003. Feature-based structure and CSS Modules

- Status: Accepted
- Date: 2026-12-18

## Context

The prototype kept every screen in a single `Pages.tsx` of minified one-liners and a 37 KB single-line global stylesheet. That doesn't scale to 19+ screens being built in parallel.

## Decision

- Organise by product capability: `src/features/<name>/` with an `index.ts` public API, a composition root in `src/app/`, and shared building blocks in `src/shared/` (created on first real reuse). ESLint blocks deep imports into features and deep relative paths.
- Style with CSS Modules co-located with components. Brand values live only as CSS custom properties in `src/styles/tokens.css`.

## Alternatives considered

- **Layer-based folders** (`components/`, `pages/`, `hooks/`): spreads one feature across the tree and invites tangled imports.
- **Tailwind / utility CSS:** quick to write, but it bloats JSX for the layered glass/cinematic styles in the designs, and tokens would end up duplicated in its config.
- **CSS-in-JS:** runtime cost and React 19 streaming friction, with no benefit for us.

## Consequences

Each feature can be built and reviewed in isolation, and a feature can be deleted by deleting its folder. Shared UI needs deliberate promotion into `shared/`.
