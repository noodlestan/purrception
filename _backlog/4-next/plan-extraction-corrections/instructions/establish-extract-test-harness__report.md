# Sub-Agent REPORT

**Plan:** `extraction-corrections`

**Iteration Id:** `establish-extract-test-harness`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                                                                     | Artefact                                                                                                                                                               | Status   |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Vendored fixture program covering interfaces, type aliases, functions, typed arrow consts, JSDoc tags, constants, and non-constant files | `$EXTRACT/src/test/fixtures/program/{types,functions,constants,other}.ts`                                                                                              | Done     |
| Fixture program helper                                                                                                                   | `$EXTRACT/src/test/helpers/program/createFixtureProgram.ts`                                                                                                            | Done     |
| Baseline extraction tests                                                                                                                | `$EXTRACT/src/extractors/extractTypesFromProgram.test.ts`, `$EXTRACT/src/extractors/extractFunctionsFromProgram.test.ts`, `$EXTRACT/src/program/createProgram.test.ts` | Done     |
| Coverage threshold floor                                                                                                                 | `$EXTRACT/vitest.config.ts` (`lines: 75`, `functions: 85`, `branches: 60`, `statements: 75`)                                                                           | Done     |
| No production code changes                                                                                                               | —                                                                                                                                                                      | Verified |

#### Files changed

- `cli/lang-ts-extract/src/test/fixtures/program/types.ts` — added `Base`, generic `Sample<T>` interface with member JSDoc and index signature, `Alias`, `List`, and rich type-form aliases (union, intersection, tuple, shorthand/generic array, function, template literal, conditional with `infer`, mapped, `Pick`, `Omit`, `keyof`, literal, generic ref).
- `cli/lang-ts-extract/src/test/fixtures/program/functions.ts` — added `ParserFactory`, `Parsed`, `declared`, `plain`, `typed`, and `annotated` (with `@param`, `@returns`, `@deprecated`).
- `cli/lang-ts-extract/src/test/fixtures/program/constants.ts` — added `BLOCK_TYPES`, `TYPED_TYPES`, `WORDS`, `COUNT`, `ENABLED`, `PARSERS`, `JSDOC_TYPES`, `OPAQUE`, `notAConstant`, and re-exported `PRIVATE_CONSTANT as REEXPORTED`.
- `cli/lang-ts-extract/src/test/fixtures/program/other.ts` — added `NOT_IN_CONSTANTS` outside `constants.ts`.
- `cli/lang-ts-extract/src/test/helpers/program/createFixtureProgram.ts` — builds a `ProgramAPI` over the fixture directory for a list of filenames.
- `cli/lang-ts-extract/src/extractors/extractTypesFromProgram.test.ts` — baseline tests for type alias JSDoc, interface members, and the full rich type name list.
- `cli/lang-ts-extract/src/extractors/extractFunctionsFromProgram.test.ts` — baseline tests for function declaration, plain arrow const, typed arrow const, and JSDoc tags.
- `cli/lang-ts-extract/src/program/createProgram.test.ts` — baseline tests for file docs, imported symbols, and declared symbol indexing.
- `cli/lang-ts-extract/vitest.config.ts` — lowered thresholds from `90/90/70/90` to `75/85/60/75` (lines/functions/branches/statements).

### Verification

All commands run in `checkouts/purrception` unless stated otherwise.

- `cd cli/lang-ts-extract && npm run lint:fix` — passed.
- `cd cli/lang-ts-extract && npm run lint` — passed (prettier, eslint, `tsc --noEmit`).
- `cd cli/lang-ts-extract && npm run test:ci` — passed: `3` test files passed, `10` tests passed. Coverage: statements `79.07% (378/478)`, branches `61.89% (203/328)`, functions `85.84% (91/106)`, lines `78.72% (359/456)`; all above the configured floor.
- `cd cli/lang-ts-extract && npm run ci` — passed (lint + build + test:ci).
- `npm run ci` (repository root) — passed: `4 successful, 4 total`; root prettier check passed and all package ci tasks passed.
- `npm run peer:check` — passed with no findings.
- Pre-commit hook — passed (`0-clean`, `1-extract`, `2-peer`, `3-ci`).
- `git status --porcelain` before commit — only the 9 iteration files staged/untracked; no production files changed.
- `git diff --name-only HEAD~1 HEAD -- libs/lang-ts/vitest.config.ts` — empty (file unchanged).
- Fixture imports — only `import type { ParserFactory } from './functions.js';` inside the fixture tree; no imports outside `$PURRCEPTION`.

### Commit

- Hash: `292918f`
- Message:

```text
test(lang-ts-extract): Establish test harness and fixtures.

- Lower coverage thresholds to the measured baseline until full coverage is authored.
```

- Policy: `NOPUSH` — committed, not pushed.

### Deviations

- The instruction's Step 3 parenthetical asked the interface test to assert member `name` type `{ kind: 'primitive', primitive: 'string' }`, while Step 1 defines `Sample<T>` with property `name: T`. Since extraction does not resolve generic type parameters, `name` is extracted as `{ kind: 'ref', ref: 'T' }`. The fixture follows Step 1 (`name: T`) and the test asserts the actual baseline behaviour (`kind: 'ref'`, `ref: 'T'`) plus the member description. No source change was made for this.
- `constants.ts` declares the local `createOpaque` function before `OPAQUE` to satisfy `@typescript-eslint/no-use-before-define`.
- `RichConditional<T>` uses `T extends Array<infer Item> ? Item : never` (still a conditional type) to exercise the existing `infer` helper branch.

## Blockers (if any)

None.

## Feedback

### For the planner

- The `Sample<T>` member-type expectation in Step 3 conflicts with the `name: T` fixture definition in Step 1; it should assert `{ kind: 'ref', ref: 'T' }` or the fixture should use a concrete `string` member.
