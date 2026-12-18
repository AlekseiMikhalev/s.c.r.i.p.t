# 0001. Record architecture decisions

- Status: Accepted
- Date: 2026-12-18

## Context

The frontend is being built from day one by several people and AI agents. Decisions made in chat or in someone's head get lost, re-litigated or silently broken.

## Decision

Record every significant architecture decision as a numbered, immutable ADR in `docs/adr/`. Supersede an ADR with a new one rather than editing it.

## Alternatives considered

- Wiki pages: drift away from the code and are invisible to agents working in the repo.
- PR descriptions only: hard to find later.

## Consequences

A small writing cost per decision. Agents and new joiners can read the "why" next to the code. `CLAUDE.md` links here.
