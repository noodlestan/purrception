# Sub-Agent REPORT

**Plan:** `extraction-corrections`

**Iteration Id:** `extract-constants`

**Outcome:** `COMPLETED`

## Evidence

### Changes

| Goal                                                                                  | Artefact                                                                                                                                                                                   | Status   |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `constants.ts` file gate and `UPPER_SNAKE_CASE` name gate                             | `$EXTRACT/src/constants.ts`, `$EXTRACT/src/program/helpers/getProgramConstants.ts`, `$EXTRACT/src/program-node/helpers/isConstantName.ts`                                                  | Done     |
| Type derivation priority (annotation → `@type` JSDoc → literal inference → `unknown`) | `$EXTRACT/src/program-node/helpers/extractConstantType.ts`                                                                                                                                 | Done     |
| Declaration extraction with JSDoc metadata and `constant` kind                        | `$EXTRACT/src/program-node/extractConstantFromDeclaration.ts`                                                                                                                              | Done     |
| Program extractor and `ProgramFileAPI.constants()` / `ProgramAPI.extractConstants()`  | `$EXTRACT/src/extractors/extractConstantsFromProgram.ts`, `$EXTRACT/src/program/types.ts`, `$EXTRACT/src/program/createProgramFile.ts`, `$EXTRACT/src/program/createProgram.ts`            | Done     |
| Export detection for variable declarations                                            | `$EXTRACT/src/program/helpers/getExportMap.ts`, `$EXTRACT/src/program-node/helpers/isExportedDeclaration.ts`                                                                               | Done     |
| Barrel exports for new helpers/extractors                                             | `$EXTRACT/src/program/helpers/index.ts`, `$EXTRACT/src/program-node/helpers/index.ts`, `$EXTRACT/src/program-node/index.ts`, `$EXTRACT/src/extractors/index.ts`                            | Done     |
| Fixture JSDoc tags for constant metadata assertions                                   | `$EXTRACT/src/test/fixtures/program/constants.ts` (`BLOCK_TYPES` gains `@template` and `@deprecated`)                                                                                      | Done     |
| Extraction, name and type-derivation tests                                            | `$EXTRACT/src/extractors/extractConstantsFromProgram.test.ts`, `$EXTRACT/src/program-node/helpers/isConstantName.test.ts`, `$EXTRACT/src/program-node/helpers/extractConstantType.test.ts` | Done     |
| No package version bump                                                               | `$EXTRACT/package.json`, `$LANG_TS/package.json` unchanged                                                                                                                                 | Verified |

#### Files changed

- `$EXTRACT/src/constants.ts` — added `CONSTANTS_FILE_STEM` and `CONSTANT_NAME_PATTERN`.
- `$EXTRACT/src/extractors/index.ts` — exported `extractConstantsFromProgram`.
- `$EXTRACT/src/extractors/extractConstantsFromProgram.ts` — added constant extraction over a program file.
- `$EXTRACT/src/extractors/extractConstantsFromProgram.test.ts` — added fixture tests for name/export/file gates, types, and JSDoc metadata.
- `$EXTRACT/src/program-node/index.ts` — exported `extractConstantFromDeclaration`.
- `$EXTRACT/src/program-node/extractConstantFromDeclaration.ts` — added declaration extractor for constants.
- `$EXTRACT/src/program-node/helpers/index.ts` — exported `extractConstantType` and `isConstantName`.
- `$EXTRACT/src/program-node/helpers/extractConstantType.ts` — added type derivation helper.
- `$EXTRACT/src/program-node/helpers/extractConstantType.test.ts` — added direct tests for every derivation branch.
- `$EXTRACT/src/program-node/helpers/isConstantName.ts` — added `UPPER_SNAKE_CASE` name guard.
- `$EXTRACT/src/program-node/helpers/isConstantName.test.ts` — added valid/invalid name tests.
- `$EXTRACT/src/program-node/helpers/isExportedDeclaration.ts` — admitted `ts.VariableDeclaration`.
- `$EXTRACT/src/program/createProgram.ts` — added `extractConstants` and wired it into `ProgramAPI`.
- `$EXTRACT/src/program/createProgramFile.ts` — added `constants()`.
- `$EXTRACT/src/program/types.ts` — added `constants()` and `extractConstants()` signatures.
- `$EXTRACT/src/program/helpers/index.ts` — exported `getProgramConstants`.
- `$EXTRACT/src/program/helpers/getExportMap.ts` — maps non-function variable declarations to their exported names.
- `$EXTRACT/src/program/helpers/getProgramConstants.ts` — added `constants.ts` file-stem gate and non-function variable filter.
- `$EXTRACT/src/test/fixtures/program/constants.ts` — added `@template` and `@deprecated` tags to `BLOCK_TYPES`.

### Verification

| Command                                   | Result                                                                                                                                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$EXTRACT`: `npm run lint:fix`            | Passed; Prettier reported all files formatted.                                                                                                                                                                            |
| `$EXTRACT`: `npm run lint`                | Passed (Prettier, ESLint, `tsc --noEmit`).                                                                                                                                                                                |
| `$EXTRACT`: `npm run test:ci`             | 6 test files passed, 25 tests passed. Coverage: statements 82.48% (471/571), branches 68.82% (276/401), functions 87.9% (109/124), lines 82.2% (448/545). Thresholds: lines 75, functions 85, branches 60, statements 75. |
| `$EXTRACT`: `npm run ci`                  | Passed (lint, build, test:ci); 6 test files / 25 tests passed.                                                                                                                                                            |
| `$PURRCEPTION` root: `npm run ci`         | Passed; turbo 4/4 packages successful. `@purrception/lang-ts`: 3 files / 17 tests passed; `@purrception/lang-ts-extract`: 6 files / 25 tests passed; primitives and source-fs exited 0 with no test files.                |
| `$PURRCEPTION` root: `npm run peer:check` | Passed with no findings.                                                                                                                                                                                                  |
| Pre-commit hook (`git commit`)            | Passed: `0-clean`, `1-extract`, `2-peer`, `3-ci` all succeeded. `1-extract` reported no tasks executed (turbo exit 0).                                                                                                    |

### Commit

- **Hash:** `78fbe8c4187f58c5777e6e4dadc255aeaae7091a`
- **Policy:** `NOPUSH` — committed, not pushed.
- **Message:**

```text
build(lang-ts-extract): Extract constants from constants files.

- Gate to exported UPPER_SNAKE_CASE declarations in constants.ts files.
- Derive type from annotation, @type JSDoc, literal inference, or unknown.
```

### Final verification checklist

- `ProgramAPI.extractConstants` exists and `extractConstantsFromProgram` is exported from `$EXTRACT/src/index.ts`: Verified.
- Fixture assertions cover `new Set([...])` → `Set<string>`, explicit annotation (`PARSERS`), `@type` JSDoc (`JSDOC_TYPES`), literal inference (`WORDS`, `COUNT`, `ENABLED`), `unknown` fallback (`OPAQUE`), `constants.ts` / `UPPER_SNAKE_CASE` / export gates (`other.ts`, `PRIVATE_CONSTANT`, `notAConstant`), re-export alias (`REEXPORTED`), and JSDoc metadata: Verified.
- Existing type and function extraction tests pass unchanged: Verified (test files unmodified).
- No package version changed: Verified.
- No push performed: Verified.

## Blockers (if any)

None.

## Deviations

- `inferArrayElementType` in `$EXTRACT/src/program-node/helpers/extractConstantType.ts` takes an `inferElement` callback instead of directly calling `inferLiteralType`, because ESLint's `@typescript-eslint/no-use-before-define` rejects the mutual forward reference. Behaviour is identical to the instruction snippet.
- Root `npm run ci` initially failed on a pre-existing untracked report (`$PLAN/instructions/establish-extract-test-harness__report.md`) because root Prettier checks untracked files. It was formatted in place with Prettier and remains untracked; no tracked file changed. All pre-existing untracked iteration reports remain untracked.
