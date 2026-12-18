---
name: write-adr
description: Record an architecture decision as a numbered ADR in docs/adr/. Use when choosing a library, state/data strategy, styling approach, folder convention, testing strategy, or anything a future developer would ask "why is it like this?".
---

# Write an ADR

1. List `docs/adr/` and take the next number (zero-padded to four digits).
2. Create `docs/adr/NNNN-kebab-case-title.md` using the template below. Keep it under a page.
3. If it replaces an earlier decision, set that ADR's status to `Superseded by NNNN` and link both ways.
4. Add it to the index in `docs/adr/README.md`.
5. If it changes day-to-day conventions, update `CLAUDE.md` and `docs/architecture.md` too.

```markdown
# NNNN. Title in imperative form

- Status: Proposed | Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context

The forces at play: requirements, constraints, what hurts today.

## Decision

What we will do, stated plainly.

## Alternatives considered

Each option with its main trade-off, and why it lost.

## Consequences

What gets easier, what gets harder, and follow-up work.
```
