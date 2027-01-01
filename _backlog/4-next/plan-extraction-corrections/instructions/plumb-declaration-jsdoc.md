# Instructions: `plumb-declaration-jsdoc`

**Plan:** `extraction-corrections`

**Iteration Id:** `plumb-declaration-jsdoc`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/plumb-declaration-jsdoc__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `plumb-declaration-jsdoc`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                              | Purpose                                         |
| -------------- | ---------------------------------------------------------- | ----------------------------------------------- |
| `$WORKSPACE`   | Current working directory                                  | Workspace root directory.                       |
| `$PURRCEPTION` | `$WORKSPACE/checkouts/purrception`                         | Purrception monorepo checkout.                  |
| `$EXTRACT`     | `$PURRCEPTION/cli/lang-ts-extract`                         | `@purrception/lang-ts-extract` package changed. |
| `$PLAN`        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections` | This plan and its instructions.                 |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `plumb-declaration-jsdoc`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

Interface declarations and typed arrow-const functions keep their extracted JSDoc metadata (`description`, `templateTags`, `tags`) in the returned declaration nodes, with no change to type-alias or plain-function extraction.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Conventions: TypeScript — `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Plan: `$PLAN/plan.md` — Decisions and this iteration.
- Reference: `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts` — extracts `jsDoc` at line 25 and early-returns the interface branch at lines 28–30; the type-alias branch at lines 32–38 shows the spread to mirror.
- Reference: `$EXTRACT/src/program-node/helpers/extractInterfaceDeclaration.ts` — builds `node: { generic, heritage, members }` without JSDoc.
- Reference: `$EXTRACT/src/program-node/extractFunctionFromDeclaration.ts` — lines 96–119, the `type ?? { … }` node expression.
- Reference: `$EXTRACT/src/program-node/helpers/extractVariableFunctionType.ts` — returns a `TypeRefNode` for typed variable declarations.
- Reference: `$EXTRACT/src/test/fixtures/program/types.ts`, `functions.ts`, and `$EXTRACT/src/test/helpers/program/createFixtureProgram.ts` — fixtures and helper established by the previous iteration.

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

**Instructions:** (From `$EXTRACT/package.json`)

From `$EXTRACT/`:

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

Forward JSDoc into interface nodes and spread it into typed arrow-const nodes, plus fixture-based tests. No version bump in this iteration.

- Step 1 / 3 — Plumb interface JSDoc
- Step 2 / 3 — Spread JSDoc into typed arrow-const nodes; add tests
- Step 3 / 3 — Commit `plumb-declaration-jsdoc`

## Steps

Run commands from `$EXTRACT/` unless stated otherwise.

### Step `1 / 3` — Plumb interface JSDoc

In `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts`, pass the already-extracted `jsDoc` to the interface helper:

```ts
if (ts.isInterfaceDeclaration(declaration)) {
  return extractInterfaceDeclaration(programFile, name, declaration, jsDoc);
}
```

In `$EXTRACT/src/program-node/helpers/extractInterfaceDeclaration.ts`:

- Import `type JsDocData` from `@purrception/lang-ts` (alongside `InterfaceDeclaration` and `PurrceptionLanguageId`).
- Add a fourth parameter `jsDoc: JsDocData`.
- Destructure `const { description, templateTags, tags } = jsDoc;`.
- Spread the three fields into the returned `node`, alongside `generic`, `heritage`, and `members`:

```ts
node: {
	description,
	templateTags,
	tags,
	generic,
	heritage: extended,
	members: object.members,
},
```

This mirrors the type-alias branch in `extractTypeFromDeclaration.ts` (lines 32–38). `InterfaceTypeNode` is already `JsDocData & { generic?; heritage?; members }`, so no model change is needed.

### Step `2 / 3` — Spread JSDoc into typed arrow-const nodes; add tests

In `$EXTRACT/src/program-node/extractFunctionFromDeclaration.ts`, replace the `type ?? { … }` node construction so an explicit variable type keeps its JSDoc fields:

```ts
const node = type
  ? {
      ...type,
      description,
      templateTags,
      tags,
    }
  : {
      kind: 'function',
      generic,
      params,
      returns,
      description,
      templateTags,
      tags,
      // WIP These need to merged into params and returns structures? at extact time?
      paramTags,
      returnsTag,
    };
```

Do not add `paramTags` or `returnsTag` to the explicit-type node: `FunctionDeclaration['node']` is `FunctionTypeNode | TypeExpressionNode`, and `TypeExpressionNode` extends `JsDocData` (not `FunctionJsDocData`). Keep the synthesized-function branch unchanged otherwise.

Add assertions to the test files created by the harness iteration:

- `$EXTRACT/src/extractors/extractTypesFromProgram.test.ts`:
  - `WHEN extracting an interface THEN preserves its JSDoc description, template tags, and tags` — assert `Sample` node `description`, `templateTags` (if the fixture interface declares a `@template` tag; add one to `types.ts` if needed), and `tags` (add a tag to the interface fixture JSDoc, e.g. `@deprecated`, to cover `tags`).
  - Keep existing type-alias assertions passing unchanged.
- `$EXTRACT/src/extractors/extractFunctionsFromProgram.test.ts`:
  - `WHEN extracting a typed arrow const THEN preserves its JSDoc description, template tags, and tags` — assert the `typed` function's node keeps `kind: 'ref'` / `ref: 'ParserFactory'` and carries `description` (and `tags` if the fixture has a tag on `typed`; add one if needed).
  - Keep existing function declaration and plain arrow assertions passing unchanged.
- `$EXTRACT/src/program-node/extractTypeFromDeclaration.test.ts` (optional if the extractor-level assertions above already cover it) — a direct unit assertion that an `InterfaceDeclaration` node carries its description.

Run from `$EXTRACT/`:

```bash
npm run test:ci
npm run ci
```

Then from `$PURRCEPTION/`:

```bash
npm run ci
npm run peer:check
```

### Step `3 / 3` — Commit `plumb-declaration-jsdoc`

---

#### Commit: `plumb-declaration-jsdoc`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
fix(lang-ts-extract): Preserve JSDoc on interface and typed arrow declarations.

- Spread description, templateTags, and tags into explicit-type nodes.
```

Stage only changes under `$EXTRACT/src/` made by this iteration. Format first:

```bash
cd $EXTRACT && npm run lint:fix
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

## Final Verification

- Verify that commits have been executed and not pushed according to the commit's policy (`NOPUSH`).
- Verify that `npm run ci` passes in `$EXTRACT/` and at `$PURRCEPTION/` root (via the pre-commit hook), and that `npm run peer:check` passes at `$PURRCEPTION/` root.
- Verify that a fixture interface declaration extracted via `extractTypes` carries `description`, `templateTags`, and `tags` in its `node`.
- Verify that a fixture typed arrow const extracted via `extractFunctions` keeps `node.kind === 'ref'` and carries `description`, `templateTags`, and `tags`.
- Verify that existing type-alias, function-declaration, and plain-arrow tests pass unchanged.
- Verify no package version was changed in this iteration.
- Report according to the "How to Report Back to the Delegator" instructions.
