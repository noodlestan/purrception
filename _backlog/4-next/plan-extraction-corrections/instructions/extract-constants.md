# Instructions: `extract-constants`

**Plan:** `extraction-corrections`

**Iteration Id:** `extract-constants`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/extract-constants__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `extract-constants`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                              | Purpose                                                          |
| -------------- | ---------------------------------------------------------- | ---------------------------------------------------------------- |
| `$WORKSPACE`   | Current working directory                                  | Workspace root directory.                                        |
| `$PURRCEPTION` | `$WORKSPACE/checkouts/purrception`                         | Purrception monorepo checkout.                                   |
| `$LANG_TS`     | `$PURRCEPTION/libs/lang-ts`                                | `@purrception/lang-ts` package (source of the `constant` model). |
| `$EXTRACT`     | `$PURRCEPTION/cli/lang-ts-extract`                         | `@purrception/lang-ts-extract` package changed.                  |
| `$PLAN`        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections` | This plan and its instructions.                                  |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `extract-constants`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`program.extractConstants(files?)` and `extractConstantsFromProgram` extract exported `UPPER_SNAKE_CASE` constants from `constants.ts` files as `constant` declarations carrying JSDoc metadata and a type derived by priority: explicit annotation → `@type` JSDoc → simple literal inference → `unknown`. Constants in other files, non-exported declarations, and non-`UPPER_SNAKE_CASE` names are ignored.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Conventions: TypeScript — `$PURRCEPTION/node_modules/@noodlestan/conventions-typescript/art/index.md` (Constants Location, All Caps Constants, Verb Function Names, No Abbreviations, No Multi-Line Nested Declarations).
- Conventions: Unit Tests — `$PURRCEPTION/node_modules/@noodlestan/conventions-unit-tests/art/index.md`.
- Plan: `$PLAN/plan.md` — Decisions (constant kind, gate location, type derivation priority) and this iteration.
- Reference: `$LANG_TS/src/declaration/types.ts` — `ConstantDeclaration` and `ConstantTypeNode` added by the previous iteration.
- Reference: `$LANG_TS/src/declaration/helpers/isConstantDeclaration.ts` — guard for constant declarations.
- Reference: `$EXTRACT/src/program/createProgram.ts` and `$EXTRACT/src/program/createProgramFile.ts` — the API to extend (mirror `extractFunctions` / `functions()`).
- Reference: `$EXTRACT/src/program/types.ts` — `ProgramAPI` / `ProgramFileAPI`.
- Reference: `$EXTRACT/src/program/helpers/getProgramFunctions.ts` and `getProgramTypes.ts` — AST visiting patterns.
- Reference: `$EXTRACT/src/program/helpers/getExportMap.ts` and `$EXTRACT/src/program-node/helpers/isExportedDeclaration.ts` — export detection to extend for variable declarations.
- Reference: `$EXTRACT/src/program-node/extractTypeFromDeclaration.ts` and `helpers/extractTypeExpression.ts`, `extractTypeRef.ts`, `extractExportedName.ts` — extraction helpers to reuse.
- Reference: `$EXTRACT/src/jsdoc/extractNodeJsDoc.ts` — JSDoc extraction to reuse.
- Reference: `$EXTRACT/src/test/fixtures/program/constants.ts`, `other.ts`, and `$EXTRACT/src/test/helpers/program/createFixtureProgram.ts` — fixtures and helper established by the harness iteration.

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

Add the constant extraction pipeline and its tests. No version bump in this iteration.

- Step 1 / 5 — Add constant extraction constants and gates
- Step 2 / 5 — Add type derivation helper
- Step 3 / 5 — Add the declaration extractor and program API
- Step 4 / 5 — Extend export detection; add tests
- Step 5 / 5 — Commit `extract-constants`

## Steps

Run commands from `$EXTRACT/` unless stated otherwise.

### Step `1 / 5` — Add constant extraction constants and gates

Create `$EXTRACT/src/constants.ts`:

```ts
export const CONSTANTS_FILE_STEM = 'constants';

export const CONSTANT_NAME_PATTERN = /^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/;
```

Create `$EXTRACT/src/program-node/helpers/isConstantName.ts`:

```ts
import { CONSTANT_NAME_PATTERN } from '../../constants.js';

/**
 * Tells whether a name follows the `UPPER_SNAKE_CASE` convention required for
 * exported constants.
 */
export function isConstantName(name: string): boolean {
  return CONSTANT_NAME_PATTERN.test(name);
}
```

Create `$EXTRACT/src/program/helpers/getProgramConstants.ts`:

```ts
import path from 'node:path';

import ts from 'typescript';

import { CONSTANTS_FILE_STEM } from '../../constants.js';

/**
 * Lists candidate constant declarations in a source file.
 *
 * Only `constants.ts` files may declare constants, and only non-function
 * variable declarations qualify (arrow and function expressions belong to
 * function extraction).
 */
export function getProgramConstants(sourceFile: ts.SourceFile): ts.VariableDeclaration[] {
  const fileStem = path.parse(sourceFile.fileName).name;
  if (fileStem !== CONSTANTS_FILE_STEM) {
    return [];
  }

  const out: ts.VariableDeclaration[] = [];

  const visit = (node: ts.Node) => {
    if (ts.isVariableStatement(node)) {
      for (const decl of node.declarationList.declarations) {
        const init = decl.initializer;
        if (init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))) {
          continue;
        }
        out.push(decl);
      }
    } else {
      ts.forEachChild(node, visit);
    }
  };

  visit(sourceFile);
  return out;
}
```

Add `export * from './getProgramConstants.js';` to `$EXTRACT/src/program/helpers/index.ts` and `export * from './isConstantName.js';` to `$EXTRACT/src/program-node/helpers/index.ts`.

### Step `2 / 5` — Add type derivation helper

Create `$EXTRACT/src/program-node/helpers/extractConstantType.ts`:

```ts
import {
  type TypeExpressionNode,
  createPrimitiveNode,
  createTypeRefNode,
} from '@purrception/lang-ts';
import ts from 'typescript';

import { extractTypeExpression } from './extractTypeExpression.js';

function findJsDocTypeTag(node: ts.Node): ts.JSDocTypeTag | undefined {
  for (const jsDoc of ts.getJSDocCommentsAndTags(node)) {
    if (!ts.isJSDoc(jsDoc)) {
      continue;
    }
    for (const tag of jsDoc.tags ?? []) {
      if (ts.isJSDocTypeTag(tag)) {
        return tag;
      }
    }
  }
  return undefined;
}

function unwrapExpression(expression: ts.Expression): ts.Expression {
  if (
    ts.isParenthesizedExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isSatisfiesExpression(expression)
  ) {
    return unwrapExpression(expression.expression);
  }
  return expression;
}

function inferArrayElementType(expression: ts.ArrayLiteralExpression): TypeExpressionNode {
  if (expression.elements.length === 0) {
    return createPrimitiveNode('unknown');
  }
  const inferred = expression.elements.map(element => inferLiteralType(element));
  const first = inferred[0] as TypeExpressionNode;
  const same = inferred.every(item => JSON.stringify(item) === JSON.stringify(first));
  return same ? first : createPrimitiveNode('unknown');
}

function inferLiteralType(expression: ts.Expression): TypeExpressionNode {
  const node = unwrapExpression(expression);

  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return createPrimitiveNode('string');
  }
  if (ts.isNumericLiteral(node)) {
    return createPrimitiveNode('number');
  }
  if (
    ts.isPrefixUnaryExpression(node) &&
    (node.operator === ts.SyntaxKind.MinusToken || node.operator === ts.SyntaxKind.PlusToken) &&
    ts.isNumericLiteral(node.operand)
  ) {
    return createPrimitiveNode('number');
  }
  if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword) {
    return createPrimitiveNode('boolean');
  }
  if (ts.isBigIntLiteral(node)) {
    return createPrimitiveNode('bigint');
  }
  if (ts.isArrayLiteralExpression(node)) {
    return {
      kind: 'array',
      elements: inferArrayElementType(node),
    };
  }
  if (ts.isNewExpression(node)) {
    if (node.typeArguments?.length) {
      return createTypeRefNode(
        node.expression.getText(),
        node.typeArguments.map(arg => extractTypeExpression(arg)),
      );
    }
    if (
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'Set' &&
      node.arguments?.length === 1 &&
      ts.isArrayLiteralExpression(node.arguments[0] as ts.Expression)
    ) {
      const element = inferArrayElementType(node.arguments[0] as ts.ArrayLiteralExpression);
      return createTypeRefNode('Set', [element]);
    }
  }
  return createPrimitiveNode('unknown');
}

export function extractConstantType(declaration: ts.VariableDeclaration): TypeExpressionNode {
  if (declaration.type) {
    return extractTypeExpression(declaration.type);
  }
  const typeTag = findJsDocTypeTag(declaration);
  if (typeTag?.typeExpression) {
    return extractTypeExpression(typeTag.typeExpression.type);
  }
  if (declaration.initializer) {
    return inferLiteralType(declaration.initializer);
  }
  return createPrimitiveNode('unknown');
}
```

The priority is exact and must not be reordered:

1. Explicit annotation (`declaration.type`) → `extractTypeExpression`.
2. `@type` JSDoc tag (`ts.JSDocTypeTag`) → `extractTypeExpression(tag.typeExpression.type)`.
3. Simple literal inference from the initializer: string/number/boolean/bigint literals, homogeneous array literals, `new X<T>(...)` with explicit type arguments (`TypeRefNode { kind: 'ref', ref, params }`), and unparameterized `new Set([...])` from its array-literal argument.
4. `unknown` fallback (`createPrimitiveNode('unknown')`).

Add `export * from './extractConstantType.js';` to `$EXTRACT/src/program-node/helpers/index.ts`.

### Step `3 / 5` — Add the declaration extractor and program API

Create `$EXTRACT/src/program-node/extractConstantFromDeclaration.ts`:

```ts
import { type ConstantDeclaration, PurrceptionLanguageId } from '@purrception/lang-ts';
import ts from 'typescript';

import { extractNodeJsDoc } from '../jsdoc/index.js';
import type { ProgramFileAPI } from '../program/index.js';

import {
  extractConstantType,
  extractExportedName,
  isConstantName,
  isExportedDeclaration,
} from './helpers/index.js';

/**
 * Extracts a single constant declaration from a TypeScript variable declaration.
 *
 * Only exported, `UPPER_SNAKE_CASE` identifiers in `constants.ts` files are
 * considered (the file gate lives in `getProgramConstants`). The constant's
 * type is derived from its annotation, its `@type` JSDoc tag, or a simple
 * literal inference, falling back to `unknown`. Initializer contents are not
 * modelled.
 */
export function extractConstantFromDeclaration(
  programFile: ProgramFileAPI,
  declaration: ts.VariableDeclaration,
): ConstantDeclaration | undefined {
  if (!ts.isIdentifier(declaration.name)) {
    return undefined;
  }
  if (!isConstantName(declaration.name.text)) {
    return undefined;
  }
  if (!isExportedDeclaration(programFile, declaration)) {
    return undefined;
  }

  const map = programFile.exportsMap();
  const name = extractExportedName(declaration, map);
  if (!isConstantName(name)) {
    return undefined;
  }

  const { description, templateTags, tags } = extractNodeJsDoc(declaration);
  const type = extractConstantType(declaration);

  return {
    at: programFile.filepath,
    name,
    lang: PurrceptionLanguageId,
    kind: 'constant',
    private: false,
    node: {
      type,
      description,
      templateTags,
      tags,
    },
  };
}
```

Add `export * from './extractConstantFromDeclaration.js';` to `$EXTRACT/src/program-node/index.ts`.

Create `$EXTRACT/src/extractors/extractConstantsFromProgram.ts`:

```ts
import type { ConstantDeclaration } from '@purrception/lang-ts';

import { type ProgramFileAPI } from '../program/index.js';
import { extractConstantFromDeclaration } from '../program-node/index.js';

/**
 * Extracts all exported `UPPER_SNAKE_CASE` declarations from a `constants.ts` file.
 *
 * Constants in other files are ignored by the `constants.ts` convention gate.
 * Returned declarations carry a derived type (annotation, `@type` JSDoc, simple
 * literal inference, or `unknown`) and the declaration's JSDoc metadata.
 */
export function extractConstantsFromProgram(program: ProgramFileAPI): ConstantDeclaration[] {
  const maybeConstants = program
    .constants()
    .map(declaration => extractConstantFromDeclaration(program, declaration));

  return maybeConstants.filter((x): x is ConstantDeclaration => x !== undefined);
}
```

Add `export * from './extractConstantsFromProgram.js';` to `$EXTRACT/src/extractors/index.ts`.

Extend the program API:

- `$EXTRACT/src/program/types.ts`:
  - Import `ConstantDeclaration` from `@purrception/lang-ts`.
  - Add `constants: () => ts.VariableDeclaration[];` to `ProgramFileAPI`.
  - Add `extractConstants: (files?: string | string[]) => ConstantDeclaration[];` to `ProgramAPI`.
- `$EXTRACT/src/program/createProgramFile.ts`: add `constants: () => getProgramConstants(sourceFile),` and import `getProgramConstants` from `./helpers/index.js`.
- `$EXTRACT/src/program/createProgram.ts`:
  - Import `extractConstantsFromProgram` from `../extractors/index.js`.
  - Add an `extractConstants(files?: string | string[])` function mirroring `extractTypes` / `extractFunctions` (same `arguments.length` handling, same error guard, same `getPrograms(includeFiles).map(...).flat()` composition).
  - Include `extractConstants` in the returned `ProgramAPI` object.

### Step `4 / 5` — Extend export detection; add tests

- `$EXTRACT/src/program/helpers/getExportMap.ts`: when scanning the declarations of an exported symbol, keep mapping function initializers for arrow/function variables, and map the `VariableDeclaration` itself to the exported name for every other variable declaration (including constants and uninitialised `declare const`). Example shape:

  ```ts
  if (ts.isVariableDeclaration(decl)) {
    if (
      decl.initializer &&
      (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer))
    ) {
      map.set(decl.initializer, name);
      continue;
    }
    map.set(decl, name);
    continue;
  }
  ```

- `$EXTRACT/src/program-node/helpers/isExportedDeclaration.ts`: add `| ts.VariableDeclaration` to the node union so variable declarations resolve through `programFile.exportsMap().has(node)`.

Create `$EXTRACT/src/extractors/extractConstantsFromProgram.test.ts` using `createFixtureProgram` (from the harness iteration) and the fixture `constants.ts` and `other.ts`:

- `WHEN extracting constants THEN returns only exported UPPER_SNAKE_CASE constants` — assert exact names in source order: `BLOCK_TYPES`, `TYPED_TYPES`, `WORDS`, `COUNT`, `ENABLED`, `PARSERS`, `JSDOC_TYPES`, `OPAQUE`, `REEXPORTED` (the alias exported from `PRIVATE_CONSTANT`). Assert `kind === 'constant'` and `private === false` for all.
- `WHEN extracting a non-constants file THEN returns no constants` — `program.extractConstants('other.ts')` is `[]`.
- `WHEN constants have annotations, JSDoc types, or literals THEN derives their types` — assert:
  - `BLOCK_TYPES.node.type` is `{ kind: 'ref', ref: 'Set', params: [{ kind: 'primitive', primitive: 'string' }] }`.
  - `TYPED_TYPES.node.type` is the same `Set<string>` ref node.
  - `WORDS.node.type` is `{ kind: 'array', elements: { kind: 'primitive', primitive: 'string' } }`.
  - `COUNT.node.type` is `{ kind: 'primitive', primitive: 'number' }`.
  - `ENABLED.node.type` is `{ kind: 'primitive', primitive: 'boolean' }`.
  - `PARSERS.node.type` is `{ kind: 'array', elements: { kind: 'ref', ref: 'ParserFactory' } }` (check the exact `params` value emitted by `extractTypeRef` — `createTypeRefNode` sets `params: undefined` when absent; assert with the actual emitted shape).
  - `JSDOC_TYPES.node.type` is `Set<string>` ref node (from the JSDoc `@type` tag).
  - `OPAQUE.node.type` is `{ kind: 'primitive', primitive: 'unknown' }`.
  - `BLOCK_TYPES.node.description` is the fixture JSDoc description.
  - `BLOCK_TYPES.node.tags` / `templateTags` are captured when the fixture has tags.

Also add direct unit tests if useful:

- `$EXTRACT/src/program-node/helpers/isConstantName.test.ts` — valid (`BLOCK_TYPES`, `A`, `A1_B2`), invalid (`notAConstant`, `BLOCK-TYPES`, `_PRIVATE`, `BLOCK_TYPES_`, `BLOCK__TYPES`, empty string).
- `$EXTRACT/src/program-node/helpers/extractConstantType.test.ts` — optional direct tests for each derivation branch (including mixed array → `unknown` and empty array → `unknown` if fixtures don't cover them; add fixture cases if needed to keep coverage of the new helper above the package floor).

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

### Step `5 / 5` — Commit `extract-constants`

---

#### Commit: `extract-constants`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
build(lang-ts-extract): Extract constants from constants files.

- Gate to exported UPPER_SNAKE_CASE declarations in constants.ts files.
- Derive type from annotation, @type JSDoc, literal inference, or unknown.
```

Stage only changes under `$EXTRACT/src/` made by this iteration (source files, barrels, test files). Do not stage fixture changes from an earlier iteration that are not part of this commit; if a fixture file needs a new constant or tag case for coverage, include it. Format first:

```bash
cd $EXTRACT && npm run lint:fix
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

## Final Verification

- Verify that commits have been executed and not pushed according to the commit's policy (`NOPUSH`).
- Verify that `npm run ci` passes in `$EXTRACT/` and at `$PURRCEPTION/` root (via the pre-commit hook), and that `npm run peer:check` passes at `$PURRCEPTION/` root.
- Verify `program.extractConstants()` exists and `extractConstantsFromProgram` is exported from the package.
- Verify all fixture assertions in Step `4 / 5` pass, including the `BLOCK_TYPES`-like `new Set([...])` → `Set<string>` inference, the `@type` JSDoc fallback, the `unknown` fallback, and the `constants.ts` / `UPPER_SNAKE_CASE` / export gates.
- Verify existing type and function extraction tests pass unchanged.
- Verify no package version was changed in this iteration.
- Report according to the "How to Report Back to the Delegator" instructions.
