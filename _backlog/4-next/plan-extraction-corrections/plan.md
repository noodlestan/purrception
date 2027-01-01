# Plan: Extraction Corrections (Purrception)

**ID:** `extraction-corrections`

**Status:** `READY`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Has Context File:** `FALSE`

**Skill:** `write-plan`

**Purpose:** Stop declaration JSDoc from being dropped during extraction, align `isTypeDeclaration` with its `TypeDeclaration` predicate, and add a `constant` declaration kind gated to `constants.ts` exports.

**Description:** Refined 2027-01-01 from the 2026-12-31 draft skeleton (Art MD three-layer docs audit, cross-cutting corrections 1–3). `@purrception/lang-ts-extract` gains JSDoc plumbing for interface declarations and typed arrow-const functions, a `constant` extraction path (file and name gates, type derivation, JSDoc capture), and its first test harness with fixtures. `@purrception/lang-ts` widens `isTypeDeclaration` to match its `TypeDeclaration` predicate (`type` and `interface`), adds `isTypeAliasDeclaration` for alias-only checks, and models the `constant` declaration kind. This is a breaking 0.x change; both packages release as `0.2.0` and the purrfiles plan consumes them after the publish pause. Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections"); tracked by `milestone-art-md-hello-world` Phase 4.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

---

## Path Variables

This section lists the path variables used throughout the Plan file and its downstream work items. All file references in the Plan and downstream work items MUST use these variables — never bare filesystem paths.

| Variable                    | Resolved Path                       | Purpose                                                         |
| --------------------------- | ----------------------------------- | --------------------------------------------------------------- |
| `$WORKSPACE`                | Current working directory           | Workspace root directory.                                       |
| `$PURRCEPTION`              | `$WORKSPACE/checkouts/purrception`  | Purrception monorepo checkout where execution takes place.      |
| `$LANG_TS`                  | `$PURRCEPTION/libs/lang-ts`         | `@purrception/lang-ts` package — declaration model and guards.  |
| `$EXTRACT`                  | `$PURRCEPTION/cli/lang-ts-extract`  | `@purrception/lang-ts-extract` package — TypeScript extraction. |
| `$ARTIFICIALS`              | `$WORKSPACE/checkouts/artificials`  | Artificials planning repository.                                |
| `$ARTIFICIALS_WEB_PLANNING` | `$ARTIFICIALS/plan/artificials-web` | Audit and milestone home.                                       |
| `$ART_MD_PLANNING`          | `$ARTIFICIALS/plan/md`              | Cross-repo programme tracker and purrfiles plan.                |
| `$DOMAINS`                  | `$WORKSPACE/.agents/domains`        | Agent domains (plans, work, commits, operations, ...).          |

## Summary

Fix the three JSDoc/declaration drop points found by the Art MD docs audit (interface JSDoc, typed arrow-const JSDoc, exported constants), widen the `isTypeDeclaration` guard to match its `TypeDeclaration` predicate while keeping an alias-only guard, establish the `lang-ts-extract` test harness with vendored fixtures, and release both packages as `0.2.0` for the purrfiles plan to consume.

## Context

This section describes the upstream sources, guides, knowledge, required skills, and mandatory reading that define and support the Plan.

### Upstream Work

| Kind        | Path                                                                                                                                           | Role                                                                               |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections")                                                    | Cross-repo tracker, dependency order, and publish pauses.                          |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` (Cross-cutting corrections 1–3) | Diagnosed drop points with file and line evidence.                                 |
| Milestone   | `$ARTIFICIALS_WEB_PLANNING/_roadmap/3-now/milestone-art-md-hello-word/milestone.md` Phase 4                                                    | Tracks this plan (no local milestone exists in this repository).                   |
| Plan        | `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`                                                               | Downstream consumer of the `constant` model and extraction API, including D3 slot. |
| Plan        | `$ART_MD_PLANNING/_backlog/4-next/plan-extraction-corrections/plan.md`                                                                         | Downstream art-md meta regeneration that pins the published packages.              |

### Required Skills

- `write-plan` — Writes execution plans and implementation instructions. Required for Planning Work Item.
- `render-template` — Renders plan and instruction artefacts. Required for Drafting, Refining.

### Domains

| Domain / Path                                 | Description                                                                  |
| --------------------------------------------- | ---------------------------------------------------------------------------- |
| Domain: Plans `$DOMAINS/plans/index.md`       | Planning lifecycle for contextualising, drafting, planning, and integrating. |
| Domain: Commits `$DOMAINS/commits/index.md`   | Commit blueprints, policies, and statuses.                                   |
| Domain: Packages `$DOMAINS/packages/index.md` | Represents publishable libraries and CLIs, their grouping and publications.  |

### Knowledge

::READ `$WORKSPACE/_guide.md` (Guide) — Defines workspace operations and verification. Relevant for Setting Up, Verifying Completion.
::READ `$PURRCEPTION/_guide.md` (Guide) — Defines Purrception setup, conventions, and verification. Relevant for Setting Up, Verifying Step, Verifying Completion.
::READ `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md` (Conventions) — TypeScript conventions (Constants Location, No Interface, All Caps Constants, Verb Function Names, No Abbreviations). Relevant for Implementing, Verifying Step.
::READ `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md` (Conventions) — Unit test conventions (fixtures, prefixes, block spacing). Relevant for Implementing, Verifying Step.
::READ `$LANG_TS/src/declaration/types.ts` (Source) — `DeclarationKind`, `Declaration`, `TypeDeclaration`, `InterfaceTypeNode` — the declaration model being widened and extended. Relevant for Implementing.
::READ `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts` (Source) — The guard to widen.
::READ `$LANG_TS/src/resolve/expressions/kinds/resolveTypeRefNode.ts` (Source) — In-repo call site that works around the current narrow guard.
::READ `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts` (Source) — Type/interface extraction; extracts JSDoc then drops it on the interface branch (lines 24–30).
::READ `$EXTRACT/src/program-node/helpers/extractInterfaceDeclaration.ts` (Source) — Interface node builder (`{ generic, heritage, members }`) without JSDoc fields.
::READ `$EXTRACT/src/program-node/extractFunctionFromDeclaration.ts` (Source) — Typed arrow-const node branch (lines 96–119) that drops JSDoc.
::READ `$EXTRACT/src/program/helpers/getProgramFunctions.ts` (Source) — Variable-statement gate that only accepts arrow/function initializers (constants never reach a declaration extractor).
::READ `$EXTRACT/src/program/createProgram.ts` (Source) — `ProgramAPI` factory where `extractTypes` / `extractFunctions` are composed and `extractConstants` must be added.
::READ `$EXTRACT/src/program/createProgramFile.ts` (Source) — `ProgramFileAPI` factory where `constants()` must be added beside `types()` / `functions()`.
::READ `$EXTRACT/src/jsdoc/extractNodeJsDoc.ts` (Source) — JSDoc extraction reuse for constants.
::READ `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` (Audit) — Evidence for every gap this plan fixes.

## Scope

This section describes the working scope coordinated by the Plan.

Fix TypeScript extraction and declaration modelling in two Purrception packages. Only `@purrception/lang-ts` and `@purrception/lang-ts-extract` change; purrfiles wiring, art-md meta regeneration, and website rendering are owned by downstream plans.

### (Scope) Package: Lang TS

**Record:** `$LANG_TS/_records/package.art`

**Role:** Owns the declaration model and semantic guards every extractor and consumer shares.

**Partial:**

- `owner` — Project: Purrception
- `path` — `$LANG_TS/`
- `canonicalName` — `@purrception/lang-ts`

**Changes:**

- Widen `isTypeDeclaration` to `dec.kind === 'type' || dec.kind === 'interface'`, matching its `dec is TypeDeclaration` predicate (`TypeDeclaration = TypeExpressionDeclaration | InterfaceDeclaration`).
- Add `isTypeAliasDeclaration` preserving the current alias-only behaviour (`dec.kind === 'type'`, predicate `dec is TypeExpressionDeclaration`); export it from the declaration helpers barrel.
- Migrate the only in-repo call site (`resolveTypeRefNode`) to the widened guard, dropping its separate `isInterfaceDeclaration` check.
- Add `'constant'` to `DeclarationKind`, add `ConstantTypeNode` (`JsDocData & { type: TypeExpressionNode }`) and `ConstantDeclaration` (`DeclarationBase<'constant'> & { node: ConstantTypeNode }`), add it to the `Declaration` union, and add `isConstantDeclaration`.
- Keep `TypeDeclaration` as `TypeExpressionDeclaration | InterfaceDeclaration` — constants are not types and must not leak into `getEntityTypes`.
- Breaking change in a 0.x package: release as `0.2.0` with a CHANGELOG entry.

**Dependencies:**

- None.

### (Scope) Package: Lang TS Extract

**Record:** `$EXTRACT/_records/package.art`

**Role:** Owns extraction of TypeScript declarations and JSDoc into the Purrception AST.

**Partial:**

- `owner` — Project: Purrception
- `path` — `$EXTRACT/`
- `canonicalName` — `@purrception/lang-ts-extract`

**Changes:**

- Pass the already-extracted JSDoc into `extractInterfaceDeclaration` and spread `description`, `templateTags`, and `tags` into the `InterfaceTypeNode`.
- Spread `description`, `templateTags`, and `tags` into the explicit-type node produced for typed arrow-const functions in `extractFunctionFromDeclaration`.
- Add `constant` extraction: `getProgramConstants` (only `constants.ts` files, non-function variable declarations), `extractConstantFromDeclaration` (exported `UPPER_SNAKE_CASE` names only, JSDoc, derived type), `extractConstantType` (explicit annotation → `@type` JSDoc → simple literal inference → `unknown`), `extractConstantsFromProgram`, and the `ProgramFileAPI.constants()` / `ProgramAPI.extractConstants()` API.
- Extend `getExportMap` and `isExportedDeclaration` so exported variable declarations (constants) are recognised through the export map.
- Establish the package's vitest harness with vendored fixtures (`src/test/fixtures/program/` + `src/test/helpers/program/createFixtureProgram.ts`) and align the package coverage thresholds with the achieved baseline, recording the remaining coverage debt as a follow-up.
- Release as `0.2.0` (pinning `@purrception/lang-ts@0.2.0`) with a CHANGELOG entry; publishing pauses for the user.

**Dependencies:**

- Package: Lang TS — the `constant` declaration model and the widened guard are consumed by extraction.

## Execution Context

Execution occurs from `$WORKSPACE/`; package work is performed in the Purrception checkout `$PURRCEPTION` on branch `main`, under `$LANG_TS/` and `$EXTRACT/`. Both packages are published to npm; `@purrception/lang-ts-extract` depends on `@purrception/lang-ts` by exact pin. Publishing is a user stop point between this plan and the purrfiles plan.

---

## Items:

| Iteration / Instructions                                                                     | Status |
| -------------------------------------------------------------------------------------------- | ------ |
| Iteration: Establish Extract Test Harness `./instructions/establish-extract-test-harness.md` | `DONE` |
| Iteration: Split Type Declaration Guards `./instructions/split-type-declaration-guards.md`   | `DONE` |
| Iteration: Plumb Declaration JSDoc `./instructions/plumb-declaration-jsdoc.md`               | `DONE` |
| Iteration: Add Constant Model `./instructions/add-constant-model.md`                         | `DONE` |
| Iteration: Extract Constants `./instructions/extract-constants.md`                           | `DONE` |
| Iteration: Release Purrception Packages `./instructions/release-purrception-packages.md`     | `DONE` |

### Iteration: Establish Extract Test Harness

**Id:** `establish-extract-test-harness`

**Status:** `READY`

**Purpose:** Establish a vitest harness with vendored fixtures in `@purrception/lang-ts-extract` so every extraction correction is covered by tests and future regressions are prevented.

**Description:** Create a self-contained fixture program source tree (`types.ts`, `functions.ts`, `constants.ts`, `other.ts`) covering interfaces, type aliases, rich type expressions, function declarations, plain and typed arrow consts, JSDoc tags, and constants (including a `BLOCK_TYPES`-like `new Set([...])`), plus the `createFixtureProgram` helper. Add baseline tests for behaviour that already works, and lower the package's coverage thresholds to a documented floor because the package has no tests today.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/establish-extract-test-harness.md`

**Changes:**

- Create `$EXTRACT/src/test/fixtures/program/{types.ts, functions.ts, constants.ts, other.ts}`.
- Create `$EXTRACT/src/test/helpers/program/createFixtureProgram.ts`.
- Add baseline extraction tests under `$EXTRACT/src/extractors/` and `$EXTRACT/src/program/` (type alias JSDoc, function declaration extraction, tags, docs, imports, rich type forms).
- Update `$EXTRACT/vitest.config.ts` coverage thresholds to the documented floor (lines 75, functions 85, branches 60, statements 75), replacing the repo default (90/90/70/90) until full coverage is authored.

**Dependencies:**

- None.

#### Commits:

| ID                               | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| -------------------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `establish-extract-test-harness` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `292918f` | `COMMITTED` |

##### Commit: `establish-extract-test-harness`

**Repository:** Purrception

**Message:**

```text
test(lang-ts-extract): Establish test harness and fixtures.

- Lower coverage thresholds to the measured baseline until full coverage is authored.
```

### Iteration: Split Type Declaration Guards

**Id:** `split-type-declaration-guards`

**Status:** `READY`

**Purpose:** `isTypeDeclaration` matches its `TypeDeclaration` predicate (type aliases and interfaces), and callers that need alias-only checks have `isTypeAliasDeclaration`.

**Description:** In `@purrception/lang-ts`, widen `isTypeDeclaration` to `kind === 'type' || kind === 'interface'`, add `isTypeAliasDeclaration` with the current alias-only predicate, export it from the declaration helpers barrel, and migrate `resolveTypeRefNode` to the single widened guard with unit tests for both guards.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/split-type-declaration-guards.md`

**Changes:**

- Update `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts` to accept `kind === 'type' || kind === 'interface'`.
- Create `$LANG_TS/src/declaration/helpers/isTypeAliasDeclaration.ts` with the alias-only predicate (`dec is TypeExpressionDeclaration`).
- Export the new guard from `$LANG_TS/src/declaration/helpers/index.ts`.
- Update `$LANG_TS/src/resolve/expressions/kinds/resolveTypeRefNode.ts` to `if (!isTypeDeclaration(type))` and remove the redundant `isInterfaceDeclaration` import/check.
- Add `isTypeDeclaration.test.ts` and `isTypeAliasDeclaration.test.ts` next to the guards.

**Dependencies:**

- None.

#### Commits:

| ID                              | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| ------------------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `split-type-declaration-guards` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `3c00210` | `COMMITTED` |

##### Commit: `split-type-declaration-guards`

**Repository:** Purrception

**Message:**

```text
build(lang-ts): Include interfaces in isTypeDeclaration and add alias guard.

- Migrate resolveTypeRefNode to the widened guard.
```

### Iteration: Plumb Declaration JSDoc

**Id:** `plumb-declaration-jsdoc`

**Status:** `READY`

**Purpose:** Interface declarations and typed arrow-const functions keep their JSDoc metadata when extracted.

**Description:** In `@purrception/lang-ts-extract`, forward the JSDoc extracted by `extractTypeFromDeclaration` into `extractInterfaceDeclaration` and spread `description`, `templateTags`, and `tags` into its node, mirroring the type-alias branch; in `extractFunctionFromDeclaration`, spread the same three fields into the explicit-type node produced for typed arrow-const variables. Add fixture-based tests for both.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/plumb-declaration-jsdoc.md`

**Changes:**

- `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts`: pass `jsDoc` to `extractInterfaceDeclaration(programFile, name, declaration, jsDoc)`.
- `$EXTRACT/src/program-node/helpers/extractInterfaceDeclaration.ts`: accept `jsDoc: JsDocData`, destructure `{ description, templateTags, tags }`, spread them into `node` alongside `generic`, `heritage`, and `members`.
- `$EXTRACT/src/program-node/extractFunctionFromDeclaration.ts`: when `extractVariableFunctionType(decl)` returns a node, spread `description`, `templateTags`, and `tags` into it (`paramTags`/`returnsTag` are not admitted by `TypeExpressionNode` and stay on the synthesized function node only).
- Add tests asserting interface description/tags and typed arrow-const description/tags survive extraction.

**Dependencies:**

- Iteration `establish-extract-test-harness`.

#### Commits:

| ID                        | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| ------------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `plumb-declaration-jsdoc` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `efe8023` | `COMMITTED` |

##### Commit: `plumb-declaration-jsdoc`

**Repository:** Purrception

**Message:**

```text
fix(lang-ts-extract): Preserve JSDoc on interface and typed arrow declarations.

- Spread description, templateTags, and tags into explicit-type nodes.
```

### Iteration: Add Constant Model

**Id:** `add-constant-model`

**Status:** `READY`

**Purpose:** `@purrception/lang-ts` can represent a `constant` declaration with a type node and JSDoc metadata.

**Description:** Add `'constant'` to `DeclarationKind`, define `ConstantTypeNode` (`JsDocData & { type: TypeExpressionNode }`) and `ConstantDeclaration` (`DeclarationBase<'constant'> & { node: ConstantTypeNode }`), add `ConstantDeclaration` to the `Declaration` union, and add the `isConstantDeclaration` guard with tests. Initializer contents are deliberately not modelled.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/add-constant-model.md`

**Changes:**

- Update `$LANG_TS/src/declaration/types.ts`: `DeclarationKind` gains `'constant'`; add `ConstantTypeNode` and `ConstantDeclaration`; add `ConstantDeclaration` to `Declaration`; keep `TypeDeclaration` as type alias or interface only.
- Create `$LANG_TS/src/declaration/helpers/isConstantDeclaration.ts` with `dec is ConstantDeclaration`.
- Export the new guard from `$LANG_TS/src/declaration/helpers/index.ts`.
- Add `$LANG_TS/src/declaration/helpers/isConstantDeclaration.test.ts`.

**Dependencies:**

- None.

#### Commits:

| ID                   | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| -------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `add-constant-model` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `fa1687c` | `COMMITTED` |

##### Commit: `add-constant-model`

**Repository:** Purrception

**Message:**

```text
build(lang-ts): Add constant declaration kind.
```

### Iteration: Extract Constants

**Id:** `extract-constants`

**Status:** `READY`

**Purpose:** Exported `UPPER_SNAKE_CASE` constants in `constants.ts` files are extracted as `constant` declarations with a derived type and JSDoc.

**Description:** Add the constant extraction pipeline to `@purrception/lang-ts-extract`: file gate (`constants.ts`), name and export gates (`UPPER_SNAKE_CASE` exports), type derivation (explicit annotation → `@type` JSDoc → simple literal inference → `unknown`), JSDoc capture, `ProgramFileAPI.constants()` and `ProgramAPI.extractConstants()`, and fixture tests covering every gate and derivation branch. Extend `getExportMap` and `isExportedDeclaration` so variable declarations resolve through the export map.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/extract-constants.md`

**Changes:**

- Create `$EXTRACT/src/constants.ts` with `CONSTANTS_FILE_STEM` (`'constants'`) and `CONSTANT_NAME_PATTERN` (`/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/`).
- Create `$EXTRACT/src/program/helpers/getProgramConstants.ts` (file-stem gate; non-function variable declarations).
- Create `$EXTRACT/src/program-node/helpers/isConstantName.ts` and `extractConstantType.ts` (annotation → `@type` → literal inference → `unknown`).
- Create `$EXTRACT/src/program-node/extractConstantFromDeclaration.ts` (export gate, `UPPER_SNAKE_CASE` gate, JSDoc, node `{ type }`).
- Create `$EXTRACT/src/extractors/extractConstantsFromProgram.ts`.
- Extend `$EXTRACT/src/program/types.ts`, `createProgramFile.ts`, and `createProgram.ts` with `constants()` / `extractConstants()`.
- Extend `$EXTRACT/src/program/helpers/getExportMap.ts` and `$EXTRACT/src/program-node/helpers/isExportedDeclaration.ts` for variable declarations.
- Export new helpers/extractors from their barrels (`program/helpers/index.ts`, `program-node/helpers/index.ts`, `program-node/index.ts`, `extractors/index.ts`).
- Add `$EXTRACT/src/extractors/extractConstantsFromProgram.test.ts` covering the fixture cases: `BLOCK_TYPES`-like `new Set([...])`, `new Set<string>(...)`, arrays, primitives, explicit annotation, `@type` JSDoc, `unknown` fallback, JSDoc description, non-exported and lowercase names ignored, non-`constants.ts` files ignored.

**Dependencies:**

- Iteration `establish-extract-test-harness`.
- Iteration `add-constant-model`.

#### Commits:

| ID                  | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| ------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `extract-constants` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `78fbe8c` | `COMMITTED` |

##### Commit: `extract-constants`

**Repository:** Purrception

**Message:**

```text
build(lang-ts-extract): Extract constants from constants files.

- Gate to exported UPPER_SNAKE_CASE declarations in constants.ts files.
- Derive type from annotation, @type JSDoc, literal inference, or unknown.
```

### Iteration: Release Purrception Packages

**Id:** `release-purrception-packages`

**Status:** `READY`

**Purpose:** Release `@purrception/lang-ts@0.2.0` and `@purrception/lang-ts-extract@0.2.0` so the purrfiles plan can consume the corrected guards and extraction API.

**Description:** Bump both package versions to `0.2.0`, align `@purrception/lang-ts-extract`'s exact `@purrception/lang-ts` pin to `0.2.0`, write CHANGELOG entries (the `isTypeDeclaration` change is breaking in a 0.x package), and sync `package-lock.json`. Do not publish: publishing pauses for the user before the purrfiles plan executes.

**Instructions Mode:** `INSTRUCTIONS_SELF_CONTAINED_FILE`

**Instructions:** `./instructions/release-purrception-packages.md`

**Changes:**

- `$LANG_TS/package.json`: version `0.1.1` → `0.2.0`; `$LANG_TS/CHANGELOG.md`: add `## 0.2.0` entry.
- `$EXTRACT/package.json`: version `0.1.1` → `0.2.0`; `@purrception/lang-ts` pin `0.1.1` → `0.2.0`; `$EXTRACT/CHANGELOG.md`: add `## 0.2.0` entry.
- Run `npm install` at `$PURRCEPTION/` after each manifest bump and commit the updated `$PURRCEPTION/package-lock.json`.

**Dependencies:**

- Iteration `split-type-declaration-guards`.
- Iteration `plumb-declaration-jsdoc`.
- Iteration `add-constant-model`.
- Iteration `extract-constants`.

#### Commits:

| ID                        | Repository / Checkout / Branch        | Policy   | Hash      | Status      |
| ------------------------- | ------------------------------------- | -------- | --------- | ----------- |
| `release-lang-ts`         | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `48024aa` | `COMMITTED` |
| `release-lang-ts-extract` | Purrception / `$PURRCEPTION` / `main` | `NOPUSH` | `722006a` | `COMMITTED` |

##### Commit: `release-lang-ts`

**Repository:** Purrception

**Message:**

```text
release(lang-ts): 0.2.0.

- Widen isTypeDeclaration to include interfaces; add isTypeAliasDeclaration.
- Add the constant declaration kind.
```

##### Commit: `release-lang-ts-extract`

**Repository:** Purrception

**Message:**

```text
release(lang-ts-extract): 0.2.0.

- Pin @purrception/lang-ts@0.2.0.
- Add constant extraction; preserve declaration JSDoc.
```

## Work

### Next

Delegate Iteration: Establish Extract Test Harness (`establish-extract-test-harness`). After the release iteration, pause for the user to publish `@purrception/lang-ts@0.2.0` and `@purrception/lang-ts-extract@0.2.0` before executing the purrfiles plan.

### Blockers

- None for planning or execution. The purrfiles plan is blocked until both `0.2.0` packages are published and resolvable.

---

## Operating Instructions

### Writing Commit Message

**Purpose:** Write standardized message according to context conventions.

**Instructions:** (From `$WORKSPACE/_guide.md`)

1. Read commit message conventions from `$WORKSPACE/knowledge/conventions/writing-commit-message.art`.
2. Write the commit message following the rules defined there.

### Setting Up

**Purpose:** Prepare the execution environment.

**Instructions:** (From `$WORKSPACE/_guide.md`)

Run from the `$WORKSPACE` root:

```bash
npm ci # to install workspace dependencies.
```

### Verifying Step

**Purpose:** Confirms that a step is correct before continuing.

**Instructions:** (From `$PURRCEPTION/_guide.md`)

Run from the repository root (monorepo):

```bash
npm run ci # lint, test and build all packages
npm run peer:check # enforces Noodlestan commons conventions
```

From each package directory (`$LANG_TS/` or `$EXTRACT/`) to iterate faster:

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run test # to run the package's tests
npm run build # to produce a full build
```

### Verifying Completion

**Purpose:** Confirms that the work item has been completed and satisfies its intended outcome.

**Instructions:** (From `$PURRCEPTION/_guide.md`)

Runs automatically on pre-commit hook (from the repository root):

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
```

---

## Coordination

### Not In Scope

- **Purrfiles wiring** — consuming the `constant` declarations in module/package entities, the `getEntityTypes` interface test, and the package-level constants slot are owned by `$ART_MD_PLANNING/_backlog/4-next/plan-purrfiles-extraction-corrections/plan.md`.
- **Art MD meta regeneration and republishing** — owned by `$ART_MD_PLANNING/_backlog/4-next/plan-extraction-corrections/plan.md`.
- **Website rendering and astro-docs `ConstantsSection`** — owned by the artificials-web and noodlestan-web plans.
- **Publishing releases** — not executed by this plan; the release iteration prepares the `0.2.0` packages and the user publishes (publish pause). Downstream plans must await publication.
- **`paramTags`/`returnsTag` on typed explicit-type function nodes** — `FunctionDeclaration['node']` admits `TypeExpressionNode` (`JsDocData`), not `FunctionJsDocData`; only `description`, `templateTags`, and `tags` are spread. Reconsider only if the model is extended.

### Evidence

- **Interface JSDoc drop point** — `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts` lines 25–30 extracts `jsDoc` and early-returns `extractInterfaceDeclaration(programFile, name, declaration)`; `$EXTRACT/src/program-node/helpers/extractInterfaceDeclaration.ts` lines 29–33 build `node: { generic, heritage, members }` without JSDoc fields, while `InterfaceTypeNode = JsDocData & { generic?; heritage?; members }` (`$LANG_TS/src/declaration/types.ts` lines 29–33) already admits them. Audit: primitives 5 interfaces (`ArtCodec`, `ParseResult`, `SerializeResult`, `ArtContentSource`, `ArtDocumentSource`) described in source, undescribed in meta.
- **Typed arrow-const JSDoc drop point** — `$EXTRACT/src/program-node/extractFunctionFromDeclaration.ts` lines 96–119 compute `type = ts.isVariableDeclaration(decl) ? extractVariableFunctionType(decl) : undefined;` and assign `node = type ?? { ...description, templateTags, tags... }`. For `export const createFieldBlockParser: ConstructParserFactory = () => …`, `extractVariableFunctionType` returns a bare `TypeRefNode`; `node` keeps `kind: 'ref'` but loses `description`/`templateTags`/`tags`. Audit: 4 constructs parser factories (`createFieldBlockParser`, `createFieldInlineParser`, `createNaturalBlockParser`, `createSectionBlockParser`) described in source, absent in meta.
- **Constants never extracted** — `DeclarationKind` (`$LANG_TS/src/declaration/types.ts` line 15) is `'type' | 'interface' | 'function' | 'component'`; `$EXTRACT/src/program/helpers/getProgramFunctions.ts` lines 10–17 only accept variable statements whose initializer is an arrow function or function expression; `$EXTRACT/src/program/createProgram.ts` exposes only `extractFunctions` and `extractTypes`; `$EXTRACT/src/program/helpers/getProgramTypes.ts` collects only `TypeAliasDeclaration` and `InterfaceDeclaration`. In purrfiles, `findModuleSourceFiles` already includes `constants.ts` in the module `functions` bucket, so those files are read but yield nothing. Audit: `BLOCK_TYPES` (`parser/src/mdast/constants.ts`) missing from meta; `{@link mdast#BLOCK_TYPES}` rendered as a dead anchor.
- **Guard/predicate mismatch** — `$LANG_TS/src/declaration/helpers/isTypeDeclaration.ts` line 11 checks only `dec.kind === 'type'` while its return predicate is `dec is TypeDeclaration` (`TypeExpressionDeclaration | InterfaceDeclaration`). `$LANG_TS/src/resolve/expressions/kinds/resolveTypeRefNode.ts` line 35 compensates with `!isTypeDeclaration(type) && !isInterfaceDeclaration(type)`, while `purrfiles-entities`' `getEntityTypes` filters with `isTypeDeclaration` alone — so the audit's L3 interface render filter is a direct consequence.
- **No test harness** — neither `$LANG_TS` nor `$EXTRACT` contains any `*.test.ts` file; both vitest configs use `passWithNoTests: true`. Once a test exists, the repo default coverage thresholds (lines 90, functions 90, branches 70, statements 90) apply to the loaded sources.

### Findings

- `lang-ts-extract`'s default export extraction reads JSDoc from the variable statement while its export map is keyed by the initializer node for function-like variables (`getExportMap.ts` maps `decl.initializer` for arrow/function variables); constants need the export map to also map the variable declaration itself.
- `extractNodeJsDoc` works on `ts.VariableDeclaration` and returns `{ description, templateTags, tags }`; `@type` tags arrive as `ts.JSDocTypeTag` with a `typeExpression.type` node that `extractTypeExpression` can consume directly.
- Test fixtures under `src/**` are type-checked by `npm run lint` and declaration-emitted by `npm run build`; fixtures must type-check, matching the purrfiles construct extractor fixture precedent.
- `no-comply/libs/meta/src/entities/helpers/getEntityTypes.ts` also consumes `isTypeDeclaration` from `@purrception/lang-ts`; it will start returning interfaces once it pins `0.2.0` — a downstream breaking-change note, not part of this plan.

### Decisions

- **Widen `isTypeDeclaration`, add `isTypeAliasDeclaration` preserving alias-only checks** — the guard must match its predicate; the new alias-only guard keeps any caller needing `kind === 'type'` semantics explicit instead of overloading the widened guard.
- **Interface JSDoc plumbing in the extractor, not the model** — `InterfaceTypeNode` already extends `JsDocData`; the fix is passing the extracted JSDoc object and spreading `description`, `templateTags`, `tags` into the node, mirroring the type-alias branch.
- **Typed arrow-const JSDoc spread is limited to `JsDocData` fields** — `TypeExpressionNode` admits `description`, `templateTags`, and `tags`; `paramTags` and `returnsTag` remain `FunctionJsDocData` and are only spread on the synthesized function node.
- **Constant kind name is `constant`** — not `variable`: the extraction only models the exported constant's type and JSDoc, never the initializer contents; `constant` matches the docs vocabulary and the code-renderer plan's signature-only rendering.
- **Gate location: `@purrception/lang-ts-extract`** — the `constants.ts` file-stem gate lives in `getProgramConstants` and the `UPPER_SNAKE_CASE` + export gate lives in `extractConstantFromDeclaration`. These are TypeScript language conventions, so every consumer of the extractor gets the same behaviour; purrfiles only wires `extractConstants`.
- **Type derivation priority: explicit annotation → `@type` JSDoc → simple literal inference → `unknown`** — literal inference covers string/number/boolean/bigint literals, homogeneous array literals, `new X<T>(...)` with explicit type arguments, and `new Set([...])` from its array-literal argument. Everything else falls back to `unknown` rather than guessing from the type checker.
- **Coverage threshold floor for `lang-ts-extract`** — the package starts with zero tests and the full source is not covered by this plan's fixtures; the harness iteration sets `lines: 75, functions: 85, branches: 60, statements: 75` in `$EXTRACT/vitest.config.ts` and records the gap to the repo default (90/90/70/90) as a follow-up. `$LANG_TS` keeps the repo default because its guard tests cover the loaded guard files at 100%.

### Knowledge to Update

- `$LANG_TS/CHANGELOG.md` and `$EXTRACT/CHANGELOG.md` — release `0.2.0` entries including the breaking `isTypeDeclaration` change (done by the release iteration).

### Follow Ups

- **Restore `lang-ts-extract` coverage thresholds to the repo default (90/90/70/90)** — requires covering component extraction, exotic type-expression helpers, and the program/file API branches; recorded as coverage debt from the first harness commit.
- **Downstream consumers of the breaking `isTypeDeclaration` change** — `no-comply/libs/meta` (`getEntityTypes`) will start returning interfaces once it pins `@purrception/lang-ts@0.2.0`; verify on its next dependency bump.
- **Package-level contract types (`constructs/src/constructs/types.ts`)** — decided D3 also names contract types as package-index sections; they are outside this plan and tracked in the purrfiles plan's follow-ups.
- **`paramTags`/`returnsTag` on typed arrow-const nodes** — only if `FunctionDeclaration['node']` is widened to `FunctionJsDocData` in a future model change.

### Feedback

- None.
