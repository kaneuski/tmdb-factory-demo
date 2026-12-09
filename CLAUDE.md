# Reel Good

Reel Good is a small Next.js (App Router, TypeScript) site for browsing movies with data
from TMDB. It is a greenfield demo for the software factory. No users depend on it yet.

## Commands

```bash
npm install                       # install
npm run dev                       # dev server
npm test                          # vitest
npm run typecheck                 # tsc --noEmit
npm run lint                      # eslint
npm run build                     # next build
./.claude/scripts/gates.sh full   # the factory's deterministic verdict
```

## How you talk
## How you talk and write
Use approachable English - aligned with the ASD-STE100 Simplified Technical English standard.
This rule applies to chat replies **and** to every file you write for people to read: specs,
run records, issue and PR text, commit messages, and docs. It does not apply to code.

Write for a reader who has no context:
- Use short sentences. Give one idea in each sentence. Use active voice.
- Use simple words. Use the same word for the same thing every time.
- Start each file with "What this file is".
- Define each technical term the first time you use it, or list the terms near the top.
- Say what a name means in plain words, for example "browser storage (`localStorage`)".
- Do not use abstract words when a concrete word is available.


## Conventions

- Language: TypeScript, React 19, Next.js App Router. Use the `@/` import alias.
- Layout: pages in `app/`, shared UI in `components/`, TMDB access in `lib/tmdb.ts`.
- Pages and components are server components by default. Add `"use client"` only when
  you need state or browser APIs. A client component must never import `lib/tmdb.ts`.
- `TMDB_API_KEY` is server-only. Only `lib/tmdb.ts` may read it. Never use a
  `NEXT_PUBLIC_` name for it, never log it, never put it in `next.config.ts`.
- Do not edit these without a human: `.env*`, `lib/tmdb.ts`, `package.json`,
  `package-lock.json`, `.github/workflows/**`, and factory policy (see
  `docs/factory/CHARTER.md`). Do not add dependencies.
- Use `TMDB_USE_MOCKS=true` for local work and tests. Do not call TMDB in tests.
- Add a new test file for new behavior. Do not change an existing test.

---

# Factory rules

This repository runs a software factory. Read `docs/factory/CONTRACT.md`, then
`docs/factory/CHARTER.md`, before acting. The contract is shared with Codex through
`AGENTS.md`; it is the source of truth for queue semantics and non-negotiable rules.
For first-time setup and the local dry run, follow `docs/factory/README.md`.

## Read first

The live queue is GitHub issue labels plus `factory-handoff:v1` comments. There is no
queue file in the repository. Durable evidence lives in `.factory-runs/`.

## Non-negotiable

1. **Never merge.** GitHub branch protection is the enforcement boundary; the local hook is
   a second layer.
2. **Never edit factory policy** unless the human explicitly asks in this session. Protected
   paths are listed in the contract.
3. **Never modify an existing test in an unattended run.** An interactive change needs
   explicit human approval and a human read.
4. **Gates fail closed.** Quote the `FACTORY_GATES:` line verbatim. `RED`,
   `MISCONFIGURED`, and required skips all block progress.
5. **Verification uses a fresh context.** Delegate to `factory-verifier`.
6. **Claim one live issue per run.** Win the deterministic remote-branch claim described in
   the contract, then replace `factory:ready-to-implement` with `factory:in-progress`.

## Stopping conditions

Stop and hand back to a human when any of these is true:

- gates went red twice on the same item
- the work turns out to touch a `LOAD_BEARING` path
- the diff would exceed the charter's line limit
- the item is still ambiguous after one clarification attempt
- the review queue is already at the charter's limit

The last one is the important one and the easiest to ignore. The constraint on this factory
is not how many agents can run in parallel. It is how many decisions are pending a human's
judgment at once. When that queue is full, producing more is not progress.

## State lives in files, not conversations

Write one immutable record under `.factory-runs/` using its documented format. Update
GitHub labels for operational state. Sessions end and transcripts are not the queue.

## Writing for the next reader

Commit messages and PR bodies are written for someone who was not in this session and
cannot ask you what you were thinking. On a `client-production` repo, assume that reader is
not the author and the time is six months from now.
