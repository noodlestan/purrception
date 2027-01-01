# Instructions: `add-constant-model`

**Plan:** `extraction-corrections`

**Iteration Id:** `add-constant-model`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/add-constant-model__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `add-constant-model`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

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
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `add-constant-model`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@purrception/lang-ts` models a `constant` declaration: `DeclarationKind` includes `'constant'`, `ConstantDeclaration` carries `{ type: TypeExpressionNode } & JsDocData` as its node (initializer contents deliberately not modelled), the `Declaration` union admits it, and `isConstantDeclaration` guards it. `TypeDeclaration` stays type alias or interface only.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Conventions: TypeScript — `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Plan: `$PLAN/plan.md` — Decisions and this iteration.
- Reference: `$LANG_TS/src/declaration/types.ts` — `DeclarationKind`, `DeclarationBase`, `Declaration`, `TypeDeclaration`, `InterfaceTypeNode`, `InterfaceDeclaration`, `FunctionDeclaration`.
- Reference: `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts` and `isInterfaceDeclaration.ts` — the guard pattern to mirror.
- Reference: `$LANG_TS/src/jsdoc/types.ts` — `JsDocData`.
- Reference: `$LANG_TS/src/node/types.ts` — `TypeExpressionNode`.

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

Extend the lang-ts declaration model with the `constant` kind, its node type, and its guard, plus guard tests. No extraction changes in this iteration. No version bump (the release iteration owns versions).

- Step 1 / 3 — Add the `constant` declaration kind and node type
- Step 2 / 3 — Add `isConstantDeclaration` and its tests
- Step 3 / 3 — Commit `add-constant-model`

## Steps

Run commands from `$LANG_TS/` unless stated otherwise.

### Step `1 / 3` — Add the `constant` declaration kind and node type

In `$LANG_TS/src/declaration/types.ts`:

1. Widen `DeclarationKind`:

   ```ts
   export type DeclarationKind = 'type' | 'interface' | 'function' | 'component' | 'constant';
   ```

2. Add, after `ComponentDeclaration`:

   ```ts
   export type ConstantTypeNode = JsDocData & {
     type: TypeExpressionNode;
   };

   export type ConstantDeclaration = DeclarationBase<'constant'> & {
     node: ConstantTypeNode;
   };
   ```

3. Add `ConstantDeclaration` to the `Declaration` union:

   ```ts
   export type Declaration =
     | TypeExpressionDeclaration
     | InterfaceDeclaration
     | FunctionDeclaration
     | ComponentDeclaration
     | ConstantDeclaration;
   ```

4. Leave `TypeDeclaration` unchanged:

   ```ts
   export type TypeDeclaration = TypeExpressionDeclaration | InterfaceDeclaration;
   ```

The constant node deliberately does NOT carry the initializer value (no `value`, no literal contents). Only `type` and the inherited `JsDocData` fields exist.

### Step `2 / 3` — Add `isConstantDeclaration` and its tests

Create `$LANG_TS/src/declaration/helpers/isConstantDeclaration.ts`:

```ts
import type { DeclaredSymbol } from '@purrception/primitives';

import { PurrceptionLanguageId } from '../../constants.js';
import type { ConstantDeclaration } from '../types.js';

export function isConstantDeclaration(dec?: DeclaredSymbol): dec is ConstantDeclaration {
  return (
    typeof dec !== 'undefined' &&
    dec.lang === PurrceptionLanguageId &&
    'kind' in dec &&
    dec.kind === 'constant'
  );
}
```

Add `export * from './isConstantDeclaration.js';` to `$LANG_TS/src/declaration/helpers/index.ts`, keeping the generated `// @index(...)` header and alphabetical order (before `isFunctionDeclaration`).

Create `$LANG_TS/src/declaration/helpers/isConstantDeclaration.test.ts`:

- `GIVEN a constant declaration THEN returns true`.
- `GIVEN a type, interface, function, or component declaration THEN returns false`.
- `GIVEN a declaration from another language THEN returns false`.
- `GIVEN undefined THEN returns false`.

Import the guard directly from `./isConstantDeclaration.js` so the package's coverage thresholds are evaluated only over the loaded guard files; exercise every condition outcome above.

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

### Step `3 / 3` — Commit `add-constant-model`

---

#### Commit: `add-constant-model`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
build(lang-ts): Add constant declaration kind.
```

Stage only changes under `$LANG_TS/src/`. Format first:

```bash
cd $LANG_TS && npm run lint:fix
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

## Final Verification

- Verify that commits have been executed and not pushed according to the commit's policy (`NOPUSH`).
- Verify that `npm run ci` passes in `$LANG_TS/` and at `$PURRCEPTION/` root (via the pre-commit hook), and that `npm run peer:check` passes at `$PURRCEPTION/` root.
- Verify `DeclarationKind` includes `'constant'`, `ConstantDeclaration` and `ConstantTypeNode` are exported from `@purrception/lang-ts`, the `Declaration` union includes `ConstantDeclaration`, and `TypeDeclaration` is still `TypeExpressionDeclaration | InterfaceDeclaration`.
- Verify `isConstantDeclaration` is exported from the declaration helpers barrel and passes its tests.
- Verify no package version was changed in this iteration.
- Report according to the "How to Report Back to the Delegator" instructions.
