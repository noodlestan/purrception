# Instructions: `establish-extract-test-harness`

**Plan:** `extraction-corrections`

**Iteration Id:** `establish-extract-test-harness`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/establish-extract-test-harness__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `establish-extract-test-harness`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable                    | Resolved Path                                              | Purpose                                        |
| --------------------------- | ---------------------------------------------------------- | ---------------------------------------------- |
| `$WORKSPACE`                | Current working directory                                  | Workspace root directory.                      |
| `$PURRCEPTION`              | `$WORKSPACE/checkouts/purrception`                         | Purrception monorepo checkout.                 |
| `$EXTRACT`                  | `$PURRCEPTION/cli/lang-ts-extract`                         | Package where the test harness is established. |
| `$PLAN`                     | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections` | This plan and its instructions.                |
| `$ARTIFICIALS_WEB_PLANNING` | `$WORKSPACE/checkouts/artificials/plan/artificials-web`    | Audit and milestone home.                      |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `establish-extract-test-harness`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@purrception/lang-ts-extract` has a working vitest harness with vendored fixtures covering interfaces, type aliases, functions, typed arrow consts, JSDoc tags, and constants (including a `BLOCK_TYPES`-like `new Set([...])`), baseline tests that pass on the current behaviour, and a coverage threshold floor that lets `npm run ci` pass until full coverage is authored.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Conventions: TypeScript — `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md`.
- Conventions: Unit Tests — `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Plan: `$PLAN/plan.md` — Decisions, Findings, and this iteration.
- Reference: `$EXTRACT/src/program/createProgram.ts` and `$EXTRACT/src/program/createProgramFile.ts` — the `ProgramAPI` / `ProgramFileAPI` being exercised.
- Reference: `$EXTRACT/src/extractors/` — `extractTypesFromProgram.ts` and `extractFunctionsFromProgram.ts` (the extraction entry points exercised by the fixtures).
- Reference: `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts` and `extractFunctionFromDeclaration.ts` — the extraction entry points the fixtures exercise.
- Reference: `$EXTRACT/vitest.config.ts` — coverage thresholds to align.
- Audit: `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` — the observed drop points the fixtures mirror.
- Reference: `$WORKSPACE/checkouts/purrfiles/cli/purrfiles-extract/src/entities/Construct/test/fixtures/` — precedent vendored fixture tree inside a package.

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
npm run test # to run the package's tests
npm run test:ci # to run the tests with coverage thresholds
npm run build # to produce a full build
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

Establish the vendored fixture program in `$EXTRACT/src/test/fixtures/program/`, the fixture program helper in `$EXTRACT/src/test/helpers/program/`, baseline extraction tests, and the aligned coverage thresholds. No production code changes in this iteration.

- Step 1 / 5 — Create the fixture program sources
- Step 2 / 5 — Create the fixture program helper
- Step 3 / 5 — Add baseline extraction tests
- Step 4 / 5 — Align coverage thresholds and verify
- Step 5 / 5 — Commit `establish-extract-test-harness`

## Steps

Run commands from `$EXTRACT/` unless stated otherwise.

### Step `1 / 5` — Create the fixture program sources

Create `$EXTRACT/src/test/fixtures/program/` with four self-contained TypeScript sources (no imports from outside the fixture tree). They are compiled by `tsc --noEmit` and declaration-emitted by the build, so they must type-check under the package tsconfig.

`types.ts`:

- `Base` type (`{ id: string }`) with JSDoc.
- `Sample<T> extends Base` interface with JSDoc description and member JSDoc (properties `name: T`, optional `count?: number`, `readonly flag: boolean`, plus an index signature) — the interface-JSDoc fixture.
- `Alias` type alias (`{ value: number }`) with JSDoc.
- Rich type forms to exercise `extractTypeExpression`: union, intersection, tuple, array (`string[]` and `Array<string>`), function type, template literal, conditional, mapped type, `Pick`, `Omit`, `keyof`, literal, and a generic ref (`Record<string, List>`).

`functions.ts`:

- `ParserFactory = () => { name: string }` and `Parsed = { value: number }` with JSDoc.
- `declared(input: string): Parsed` function declaration with JSDoc.
- `plain = (input: string): Parsed => ...` arrow const with JSDoc.
- `typed: ParserFactory = () => ({ name: 'typed' })` typed arrow const with JSDoc — the typed-arrow fixture.
- `annotated(input: string): Parsed` with JSDoc `@param input …`, `@returns …`, and `@deprecated …` — the tags fixture.

`constants.ts`:

- `import type { ParserFactory } from './functions.js';`
- `BLOCK_TYPES = new Set(['paragraph', 'code'])` with JSDoc — the `BLOCK_TYPES`-like Set case (no explicit generic, inferred from the array literal).
- `TYPED_TYPES = new Set<string>(['paragraph'])` with JSDoc — explicit generic.
- `WORDS = ['alpha', 'beta']`, `COUNT = 42`, `ENABLED = true` — array and primitive literals.
- `PARSERS: ParserFactory[] = []` — explicit annotation.
- `JSDOC_TYPES` with a single JSDoc block carrying description and `@type {Set<string>}` — JSDoc type tag.
- `OPAQUE = createOpaque()` — unknown fallback (with a local `function createOpaque(): Record<string, unknown>`).
- `notAConstant = 1` — lowercase name, must be ignored by constant extraction.
- `const PRIVATE_CONSTANT = 1; export { PRIVATE_CONSTANT as REEXPORTED };` — non-exported declaration re-exported under an `UPPER_SNAKE_CASE` alias.

`other.ts`:

- `export const NOT_IN_CONSTANTS = 'ignored';` — an `UPPER_SNAKE_CASE` export outside `constants.ts`, must be ignored by constant extraction.

### Step `2 / 5` — Create the fixture program helper

Create `$EXTRACT/src/test/helpers/program/createFixtureProgram.ts`:

```ts
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import {
  createProgram,
  createProgramFilesContext,
  type ProgramAPI,
} from '../../../program/index.js';

const FIXTURE_DIR = fileURLToPath(new URL('../../fixtures/program/', import.meta.url));

/**
 * Builds a ProgramAPI over the fixture program files.
 *
 * Each entry in `files` is a filename resolved relative to
 * `src/test/fixtures/program/` and registered under the same key.
 */
export async function createFixtureProgram(files: string[]): Promise<ProgramAPI> {
  const ctx = createProgramFilesContext(FIXTURE_DIR, filename =>
    readFile(FIXTURE_DIR + filename, 'utf8'),
  );
  const entries = Object.fromEntries(files.map(file => [file, file]));

  return createProgram(ctx, entries);
}
```

Adjust imports so they resolve from the helper's location (`src/test/helpers/program/` → `src/program/index.ts` is `../../../program/index.js`).

### Step `3 / 5` — Add baseline extraction tests

Add tests for behaviour that already works today. Do not assert the bugs yet (they are fixed and tested in later iterations). Test descriptions start with `WHEN`, `FOR`, or `GIVEN`; separate setup, invocation, and assertion blocks with blank lines.

- `$EXTRACT/src/extractors/extractTypesFromProgram.test.ts`:
  - `WHEN extracting a type alias THEN preserves its JSDoc description` (asserts `Alias` node description from `types.ts`).
  - `WHEN extracting an interface THEN returns an interface declaration with its members` (asserts `Sample` has `kind: 'interface'`, member `name` type `{ kind: 'primitive', primitive: 'string' }`, member description).
  - `WHEN extracting rich type forms THEN returns every expected type name` (assert the full expected list of names from `types.ts`).
- `$EXTRACT/src/extractors/extractFunctionsFromProgram.test.ts`:
  - `WHEN extracting a function declaration THEN captures its name, params, returns, and description`.
  - `WHEN extracting a plain arrow const THEN synthesizes a function node`.
  - `WHEN extracting a typed arrow const THEN returns a ref node with the declared type name` (the `typed` function's node has `kind: 'ref'` and `ref: 'ParserFactory'`; do not assert on its description yet).
  - `WHEN extracting a function with JSDoc tags THEN captures param, returns, and other tags` (`annotated`).
- `$EXTRACT/src/program/createProgram.test.ts`:
  - `WHEN extracting file docs THEN returns the first JSDoc in the file` (`extractDocs('types.ts')` is defined).
  - `WHEN extracting imported symbols THEN returns the imported declarations` (`extractImportedSymbols()` from `constants.ts` includes `ParserFactory`; check `getImportMap`'s key: alias `ParserFactory`).
  - `WHEN indexing declared symbols THEN indexes declarations by name` (`indexDeclaredSymbols(functions, types)` has the expected keys).

### Step `4 / 5` — Align coverage thresholds and verify

Both packages currently have no tests and `passWithNoTests: true`. Once a test exists, vitest enforces the configured global coverage thresholds across loaded source files; the full `lang-ts-extract` source is not covered by this plan's fixtures, so align the package's floor in `$EXTRACT/vitest.config.ts`:

```ts
thresholds: {
	lines: 75,
	functions: 85,
	branches: 60,
	statements: 75,
},
```

Leave `$PURRCEPTION/libs/lang-ts/vitest.config.ts` untouched (its guard tests, added in a later iteration, cover the loaded guard files at 100%).

Run from `$EXTRACT/`:

```bash
npm run test:ci
npm run ci
```

Then run from `$PURRCEPTION/`:

```bash
npm run ci
npm run peer:check
```

If coverage still falls below the configured floor, do not weaken the floor further below the values above without reporting the exact numbers in your report and explaining which fixture cases are missing.

### Step `5 / 5` — Commit `establish-extract-test-harness`

---

#### Commit: `establish-extract-test-harness`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
test(lang-ts-extract): Establish test harness and fixtures.

- Lower coverage thresholds to the measured baseline until full coverage is authored.
```

Stage only the files created or changed in this iteration:

- `$EXTRACT/src/test/fixtures/program/`
- `$EXTRACT/src/test/helpers/program/`
- `$EXTRACT/src/extractors/extractTypesFromProgram.test.ts`
- `$EXTRACT/src/extractors/extractFunctionsFromProgram.test.ts`
- `$EXTRACT/src/program/createProgram.test.ts`
- `$EXTRACT/vitest.config.ts`

Format first with the package's own command:

```bash
cd $EXTRACT && npm run lint:fix
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

## Final Verification

- Verify that commits have been executed and not pushed according to the commit's policy (`NOPUSH`).
- Verify that `npm run ci` passes in `$EXTRACT/` and at `$PURRCEPTION/` root (via the pre-commit hook), and that `npm run peer:check` passes at `$PURRCEPTION/` root.
- Verify that the fixture tree has no imports reaching outside `$PURRCEPTION/`.
- Verify that no production source file was changed in this iteration (`git show --stat HEAD` shows only test files, fixture files, and `cli/lang-ts-extract/vitest.config.ts`).
- Verify that `$PURRCEPTION/libs/lang-ts/vitest.config.ts` is unchanged.
- Report according to the "How to Report Back to the Delegator" instructions.
