# Instructions: `split-type-declaration-guards`

**Plan:** `extraction-corrections`

**Iteration Id:** `split-type-declaration-guards`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/split-type-declaration-guards__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `split-type-declaration-guards`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                              | Purpose                                       |
| -------------- | ---------------------------------------------------------- | --------------------------------------------- |
| `$WORKSPACE`   | Current working directory                                  | Workspace root directory.                     |
| `$PURRCEPTION` | `$WORKSPACE/checkouts/purrception`                         | Purrception monorepo checkout.                |
| `$LANG_TS`     | `$PURRCEPTION/libs/lang-ts`                                | `@purrception/lang-ts` package being changed. |
| `$PLAN`        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections` | This plan and its instructions.               |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `split-type-declaration-guards`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`isTypeDeclaration` returns `true` for both type aliases and interfaces (matching its `dec is TypeDeclaration` predicate); `isTypeAliasDeclaration` preserves the alias-only behaviour; `resolveTypeRefNode` uses the single widened guard; both guards are covered by unit tests.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Conventions: TypeScript — `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Plan: `$PLAN/plan.md` — Decisions and this iteration.
- Reference: `$LANG_TS/src/declaration/types.ts` — `DeclarationKind`, `Declaration`, `TypeDeclaration`, `TypeExpressionDeclaration`, `InterfaceDeclaration`.
- Reference: `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts`, `isInterfaceDeclaration.ts`, and `index.ts` — the guard to widen, the sibling guard, and the barrel to extend.
- Reference: `$LANG_TS/src/resolve/expressions/kinds/resolveTypeRefNode.ts` — the in-repo call site to migrate.

- RULE: You MUST follow any links under `## Mandatory Reading` sections found in the listed files.
- RULE: If you are unable to read a file linked under `## Mandatory Reading` you must stop and REPORT A BLOCKER.

---

## Operating Instructions

### Setting Up

**Instructions:** (From `$PURRCEPTION/_guide.md`)

Run from the repository root (`$PURRCEPTION/`):

```bash
npm ci # to install dependencies.
```

### Verifying Step

**Instructions:** (From `$LANG_TS/package.json`)

From `$LANG_TS/`:

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run test:ci # to run the tests with coverage thresholds
npm run ci # to lint, build, and test with coverage
```

### Verifying Completion

**Instructions:** (From `$PURRCEPTION/_guide.md`)

Runs automatically on pre-commit hook (from the repository root `$PURRCEPTION/`):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

---

## Changes

Widen `isTypeDeclaration` to cover interfaces, add `isTypeAliasDeclaration` for alias-only checks, export it, migrate `resolveTypeRefNode`, and add unit tests for both guards. No version bump in this iteration (the release iteration owns versions).

- Step 1 / 4 — Widen `isTypeDeclaration` and add `isTypeAliasDeclaration`
- Step 2 / 4 — Export the new guard and migrate `resolveTypeRefNode`
- Step 3 / 4 — Add guard unit tests
- Step 4 / 4 — Commit `split-type-declaration-guards`

## Steps

Run commands from `$LANG_TS/` unless stated otherwise.

### Step `1 / 4` — Widen `isTypeDeclaration` and add `isTypeAliasDeclaration`

In `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts`, change the predicate so it accepts both `'type'` and `'interface'`:

```ts
export function isTypeDeclaration(dec?: DeclaredSymbol): dec is TypeDeclaration {
  return (
    typeof dec !== 'undefined' &&
    dec.lang === PurrceptionLanguageId &&
    'kind' in dec &&
    (dec.kind === 'type' || dec.kind === 'interface')
  );
}
```

Create `$LANG_TS/src/declaration/helpers/isTypeAliasDeclaration.ts` mirroring the existing guards, preserving the current alias-only behaviour:

```ts
import type { DeclaredSymbol } from '@purrception/primitives';

import { PurrceptionLanguageId } from '../../constants.js';
import type { TypeExpressionDeclaration } from '../types.js';

export function isTypeAliasDeclaration(dec?: DeclaredSymbol): dec is TypeExpressionDeclaration {
  return (
    typeof dec !== 'undefined' &&
    dec.lang === PurrceptionLanguageId &&
    'kind' in dec &&
    dec.kind === 'type'
  );
}
```

Do not change `InterfaceDeclaration`, `TypeExpressionDeclaration`, or `TypeDeclaration` themselves.

### Step `2 / 4` — Export the new guard and migrate `resolveTypeRefNode`

- In `$LANG_TS/src/declaration/helpers/index.ts`, add `export * from './isTypeAliasDeclaration.js';` keeping the generated `// @index(...)` header comment and alphabetical order (`isComponentDeclaration`, `isConstantDeclaration` when added later, `isFunctionDeclaration`, `isInterfaceDeclaration`, `isTypeAliasDeclaration`, `isTypeDeclaration`).
- In `$LANG_TS/src/resolve/expressions/kinds/resolveTypeRefNode.ts`:
  - Remove `isInterfaceDeclaration` from the import.
  - Replace `if (!isTypeDeclaration(type) && !isInterfaceDeclaration(type)) {` with `if (!isTypeDeclaration(type)) {`.

`isInterfaceDeclaration` stays exported as a public guard — only its redundant use in `resolveTypeRefNode` is removed.

### Step `3 / 4` — Add guard unit tests

Add co-located tests:

- `$LANG_TS/src/declaration/helpers/isTypeDeclaration.test.ts`:
  - `GIVEN a type alias declaration THEN returns true`.
  - `GIVEN an interface declaration THEN returns true`.
  - `GIVEN a function, component, or constant declaration THEN returns false`.
  - `GIVEN a declaration from another language THEN returns false`.
  - `GIVEN undefined THEN returns false`.
- `$LANG_TS/src/declaration/helpers/isTypeAliasDeclaration.test.ts`:
  - `GIVEN a type alias declaration THEN returns true`.
  - `GIVEN an interface declaration THEN returns false`.
  - `GIVEN a function, component, or constant declaration THEN returns false`.
  - `GIVEN a declaration from another language THEN returns false`.
  - `GIVEN undefined THEN returns false`.

Import each guard directly from its own file (`./isTypeDeclaration.js`, `./isTypeAliasDeclaration.js`) rather than from the barrel, so the package's existing coverage thresholds are evaluated only over the loaded guard files; every condition outcome above must be exercised so branch coverage passes the default thresholds.

Run from `$LANG_TS/`:

```bash
npm run test:ci
npm run ci
```

Then from `$PURRCEPTION/`:

```bash
npm run ci
npm run peer:check
```

### Step `4 / 4` — Commit `split-type-declaration-guards`

---

#### Commit: `split-type-declaration-guards`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
build(lang-ts): Include interfaces in isTypeDeclaration and add alias guard.

- Migrate resolveTypeRefNode to the widened guard.
```

Stage only changes under `$LANG_TS/src/`. Format first:

```bash
cd $LANG_TS && npm run lint:fix
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

## Final Verification

- Verify that commits have been executed and not pushed according to the commit's policy (`NOPUSH`).
- Verify that `npm run ci` passes in `$LANG_TS/` and at `$PURRCEPTION/` root (via the pre-commit hook), and that `npm run peer:check` passes at `$PURRCEPTION/` root.
- Verify `isTypeDeclaration` returns true for interface and type alias declarations and false otherwise; `isTypeAliasDeclaration` returns true only for type alias declarations.
- Verify `resolveTypeRefNode` no longer imports or calls `isInterfaceDeclaration`.
- Verify no package version was changed in this iteration.
- Report according to the "How to Report Back to the Delegator" instructions.
