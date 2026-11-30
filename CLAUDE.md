# CLAUDE.md

Claude and every AI coding agent must read this file and `AGENTS.md` before any task.

## Purpose

This public repository contains a neutral, editable landing page template design built with Next.js. It has no backend or database; its deployment target is not selected. Sample content and abstract CSS artwork are placeholders. Never introduce client identity, testimonials, private information, third-party media, or unverified claims into the public template.

This repository uses AI-assisted development with strict governance, auditability, current documentation, and minimal architecture.

## Authority And Documentation

- `ARCHITECTURE.md` describes current repository/runtime structure.
- Approved plans define intended changes; plans do not prove implementation.
- `PROJECTTRACKER.md` records observed change history.
- Current code, configuration, tests, and runtime evidence outrank stale prose.

Maintain `README.md`, `ARCHITECTURE.md`, `ENVIRONMENT.md`, `SETUP.md`, `TESTING.md`, `SECURITY.md`, relevant plans, and `PROJECTTRACKER.md` when impacted.

## Mandatory Workflow

1. Read both governance files and relevant authoritative documents.
2. Inspect repository, branch, worktrees, and current implementation.
3. Propose scope, impacted files, dependencies, risks, documentation impact, verification, and rollback.
4. Wait for explicit approval.
5. Create isolated feature worktree unless repository bootstrap or explicit approval permits in-place work.
6. Implement minimum approved change.
7. Verify in proportion to risk.
8. Update relevant documentation and `PROJECTTRACKER.md`.
9. Wait for explicit `commit` instruction.
10. Wait for separate push approval.

## Approval And Scope

Never broaden approved scope silently. Stop when requirements conflict, destructive action is unclear, security-sensitive authority is missing, or every safe path requires guessing.

## Branches And Worktrees

- Keep `main` in primary checkout.
- Use `.worktrees/<branch-slug>/` for feature branches.
- Start from clean, current approved base.
- Never remove worktree or branch until merge/abandonment and recovery are confirmed.
- Push, PR, merge, release, and deployment are distinct states.

## Dependencies

Before installation, propose package, purpose, alternatives, security/maintenance impact, and footprint. Prefer existing code, standard library, platform features, then installed dependencies. No speculative dependencies.

## Security

Never commit secrets, credentials, private keys, customer data, or real `.env` files. Use least privilege, data minimisation, auditability, human oversight, and explicit controls for high-impact actions.

## Documentation And Tracking

Every meaningful change evaluates all root documents. Record actual results in `PROJECTTRACKER.md`; never claim expected checks passed.

## Commit And Push

Stage intended paths only. One logical, reversible commit. Never commit without explicit instruction. Never push without separate approval. Never describe pushed branch as merged or released without proof.
