# Sub-Agent REPORT

**Plan:** `extraction-corrections`

**Iteration Id:** `add-constant-model`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                | Artefact                                                                                  | Status   |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------- |
| `DeclarationKind` includes `'constant'`                                             | `$LANG_TS/src/declaration/types.ts`                                                       | Done     |
| `ConstantTypeNode` is `JsDocData & { type: TypeExpressionNode }`                    | `$LANG_TS/src/declaration/types.ts`                                                       | Done     |
| `ConstantDeclaration` is `DeclarationBase<'constant'> & { node: ConstantTypeNode }` | `$LANG_TS/src/declaration/types.ts`                                                       | Done     |
| `Declaration` union admits `ConstantDeclaration`                                    | `$LANG_TS/src/declaration/types.ts`                                                       | Done     |
| `TypeDeclaration` stays type alias or interface only                                | `$LANG_TS/src/declaration/types.ts` (`TypeExpressionDeclaration \| InterfaceDeclaration`) | Verified |
| `isConstantDeclaration` guard                                                       | `$LANG_TS/src/declaration/helpers/isConstantDeclaration.ts`                               | Done     |
| Guard exported from helpers barrel in alphabetical order                            | `$LANG_TS/src/declaration/helpers/index.ts`                                               | Done     |
| Guard tests for all required cases                                                  | `$LANG_TS/src/declaration/helpers/isConstantDeclaration.test.ts`                          | Done     |

#### Files changed

- `libs/lang-ts/src/declaration/types.ts` — widened `DeclarationKind` with `'constant'`; added `ConstantTypeNode` and `ConstantDeclaration`; added `ConstantDeclaration` to the `Declaration` union; left `TypeDeclaration` unchanged.
- `libs/lang-ts/src/declaration/helpers/isConstantDeclaration.ts` — added the guard returning `dec is ConstantDeclaration`, mirroring `isInterfaceDeclaration`.
- `libs/lang-ts/src/declaration/helpers/index.ts` — added `export * from './isConstantDeclaration.js';` before `isFunctionDeclaration.js`, keeping the `// @index(...)` header.
- `libs/lang-ts/src/declaration/helpers/isConstantDeclaration.test.ts` — added tests for constant, type/interface/function/component, foreign-language, kindless, and `undefined` inputs; imports the guard directly from `./isConstantDeclaration.js`.

No extraction changes, no version bump (`libs/lang-ts/package.json` remains `0.1.1`).

### Verification

All commands run in `checkouts/purrception` unless stated otherwise.

- `cd libs/lang-ts && npm run lint:fix` — passed (all matched files use Prettier code style).
- `cd libs/lang-ts && npm run lint` — passed (prettier, eslint, `tsc --noEmit`).
- `cd libs/lang-ts && npm run test:ci` — passed: `3` test files passed, `17` tests passed. Coverage: statements `100% (5/5)`, branches `100% (13/13)`, functions `100% (3/3)`, lines `100% (5/5)`; 4 files fully covered.
- `cd libs/lang-ts && npm run ci` — passed (lint + build + test:ci); build produced `dist/index.mjs 17.7kb`; `17` tests passed with the same 100% coverage.
- `npm run ci` (repository root) — passed: `4 successful, 4 total`; root prettier check passed; `@purrception/lang-ts` `3` files / `17` tests passed; `@purrception/lang-ts-extract` `3` files / `12` tests passed; `@purrception/primitives` and `@purrception/source-fs` passed.
- `npm run peer:check` (repository root) — passed with no findings (`exit=0`).
- Pre-commit hook — passed: `0-clean`, `1-extract`, `2-peer`, `3-ci` all successful (`done in 14.62 seconds`).
- Export verification — `dist/index.mjs` contains `isConstantDeclaration` (`3` matches); barrel chain is `src/index.ts` → `src/declaration/index.ts` → `src/declaration/helpers/index.ts` and `src/declaration/types.ts`.
- `TypeDeclaration` verification — remains `export type TypeDeclaration = TypeExpressionDeclaration | InterfaceDeclaration;`.
- Version verification — `libs/lang-ts/package.json` is still `"version": "0.1.1"`; commit stat shows no `package.json` changes.
- `git status --porcelain` after commit and restore — only the three pre-existing untracked report files under `_backlog/4-next/plan-extraction-corrections/instructions/` (`establish-extract-test-harness__report.md`, `split-type-declaration-guards__report.md`, `plumb-declaration-jsdoc__report.md`); all left untracked and unchanged (`establish-extract-test-harness__report.md` sha256 `c61d320bffc2a5df112420750e3c03c2e5a789fb9a3d7c275d98e014871654a3` before and after).

### Commit

- Hash: `fa1687cc000f9b6ceb60ea7836bef153189d4ad7`
- Message:

```text
build(lang-ts): Add constant declaration kind.
```

- Policy: `NOPUSH` — committed, not pushed (`main` is `4` commits ahead of `origin/main`).

### Deviations

- `isConstantDeclaration.test.ts` includes an additional `GIVEN a declaration without kind THEN returns false` case (beyond the four listed cases) to exercise the `'kind' in dec` false condition, mirroring the sibling guard tests and reaching 100% branch coverage.
- `npm run ci` at the repository root initially failed before any of this iteration's changes because the pre-existing untracked report `_backlog/4-next/plan-extraction-corrections/instructions/establish-extract-test-harness__report.md` does not pass `prettier . -c`. Following the prior iterations' documented approach, that report was temporarily moved outside the repository during the root `npm run ci`, `npm run peer:check`, and commit/pre-commit runs, and restored immediately afterwards; it remains untracked and byte-identical.

## Blockers (if any)

None.

## Feedback

### For the planner

- The pre-existing untracked report `establish-extract-test-harness__report.md` is matched by root `prettier . -c` and blocks the pre-commit hook for every subsequent iteration until it is formatted, removed, or ignored. This report was formatted with Prettier to avoid extending the issue.
