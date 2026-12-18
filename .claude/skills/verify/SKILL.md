---
name: verify
description: Run this repo's full quality gate (format, lint, types, dead code, unit tests with coverage, build, Playwright e2e) and report results. Use before saying any change is done, before committing, or when asked to "check", "verify" or "make CI green".
---

# Verify

Run the same gate CI runs, in the order that fails fastest, and report honestly.

1. Confirm Node: `node -v` must be `^22.22.2` or `>=24.15` (see `.nvmrc`). On older Node, jsdom/undici crash when Vitest starts its workers (`Cannot read properties of undefined (reading 'bind')`). That is an environment problem: say so instead of "fixing" the code.
2. `npm run verify`: runs format:check, lint, typecheck, knip, test:coverage and build.
3. If the change touches anything a user can see or reach: `npm run test:e2e`.
4. On failure, fix the root cause and rerun the failing step, then the whole gate.
   - Prettier: `npm run format`.
   - Lint: fix the code; disable a rule inline only with a `-- reason` comment.
   - knip: delete the unused export or file; don't add ignores.
   - Coverage under threshold: add meaningful tests; never lower the thresholds.
   - Flaky e2e: find the race (usually acting before React mounted or committed). Never add retries or sleeps to make it pass.

## Report

One line per step with ✅/❌, then the failures with the relevant output. Never claim a step passed without running it in this session.
