# Instructions: `release-purrception-packages`

**Plan:** `extraction-corrections`

**Iteration Id:** `release-purrception-packages`

## Before you Start

::switch `agent-worker` — switch to the agent-worker agent mode to execute these instructions. Your mode must be `worker` before you start changing files.

These are your instructions.

RULE: If at any point you are instructed to **REPORT A BLOCKER** or you encounter a commit with `policy` set to `MANUAL` execute the instruction in the "## How to Report Back to the Delegator" section below and STOP processing any other instructions.

## How to Report Back to the Delegator

This section describes how to report back to the delegator after completing the instruction.

1. Summarise the current context, asking: are you reporting completion or a BLOCKER?
2. Gather the evidence of changes made and outcomes achieved, or the blocker error details.
3. Use the `render-template` skill with the `.agents/domains/plans/templates/instructions-report.tart` to render your report and write it next to this instruction file: `$PLAN/instructions/release-purrception-packages__report.md`. No separate delegation record is created.
4. If your prompt included a `DIRECTIVE FEEDBACK:` include the feedback sections in the rendered report.
5. Generate the response and send it back to the delegator.
6. Keep the response terse per the Working Agreements: happy face + up to 3 bullet points (done `release-purrception-packages`, created `{artefacts}`, thumbs up). The full trail lives in the report file; never repeat it in chat.

## Path Variables

| Variable       | Resolved Path                                              | Purpose                                          |
| -------------- | ---------------------------------------------------------- | ------------------------------------------------ |
| `$WORKSPACE`   | Current working directory                                  | Workspace root directory.                        |
| `$PURRCEPTION` | `$WORKSPACE/checkouts/purrception`                         | Purrception monorepo checkout.                   |
| `$LANG_TS`     | `$PURRCEPTION/libs/lang-ts`                                | `@purrception/lang-ts` package being released.   |
| `$EXTRACT`     | `$PURRCEPTION/cli/lang-ts-extract`                         | `@purrception/lang-ts-extract` package released. |
| `$PLAN`        | `$PURRCEPTION/_backlog/4-next/plan-extraction-corrections` | This plan and its instructions.                  |

## Working Agreements

The plan workflow (see the entry point guide → Planning Workflow → Working Together) runs on three working agreements:

1. **This instructions file is self-contained.** Everything you need is in this file plus its mandatory reading — never rely on session memory, chat context, or details relayed by the user.
2. **Your report is mandatory.** The rendered report file carries the full trail: evidence, changes, verification results, blockers, feedback. Your chat response is only a pointer to it.
3. **User interaction is minimal.** The user relays this instructions file to the delegator and expects a light confirmation: a happy face and up to 3 bullet points — done `release-purrception-packages`, created `{artefacts}`, thumbs up. If something goes horribly wrong, report the blocker instead of a summary.

## Goals

`@purrception/lang-ts@0.2.0` and `@purrception/lang-ts-extract@0.2.0` are prepared as releases (versions, exact dependency pin, CHANGELOG entries, lockfile), committed but not published. Publishing pauses for the user before the purrfiles plan executes.

## Mandatory Reading

- Guide: `$PURRCEPTION/_guide.md` — Setting Up, Verifying Step, Verifying Completion.
- Plan: `$PLAN/plan.md` — Decisions, Findings, and this iteration.
- Reference: `$LANG_TS/package.json`, `$LANG_TS/CHANGELOG.md` — current version `0.1.1` and changelog style.
- Reference: `$EXTRACT/package.json`, `$EXTRACT/CHANGELOG.md` — current version `0.1.1` and the `@purrception/lang-ts@0.1.1` pin.
- Reference: `$WORKSPACE/knowledge/conventions/writing-commit-message.art` — commit message conventions.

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

**Instructions:** (From `$PURRCEPTION/_guide.md`)

From `$PURRCEPTION/`:

```bash
npm run ci # lint, test and build
npm run peer:check # enforces Noodlestan commons conventions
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

Prepare both `0.2.0` releases, with CHANGELOG entries and a synced lockfile. Do not publish anything (publish pause).

- Step 1 / 5 — Release `@purrception/lang-ts@0.2.0`
- Step 2 / 5 — Commit `release-lang-ts`
- Step 3 / 5 — Release `@purrception/lang-ts-extract@0.2.0`
- Step 4 / 5 — Commit `release-lang-ts-extract`
- Step 5 / 5 — Final verification of the publish pause

## Steps

Run commands from `$PURRCEPTION/` unless stated otherwise.

### Step `1 / 5` — Release `@purrception/lang-ts@0.2.0`

- In `$LANG_TS/package.json`: set `"version": "0.2.0"`.
- In `$LANG_TS/CHANGELOG.md`: add a new section above `## 0.1.1`:

  ```md
  ## 0.2.0

  ### Changed

  - **`isTypeDeclaration` matches interfaces** — the guard now returns `true` for both `kind === 'type'` and `kind === 'interface'`, matching its `TypeDeclaration` predicate. Use the new `isTypeAliasDeclaration` for alias-only checks.

  ### Added

  - **`constant` declaration kind** — `DeclarationKind` includes `'constant'`; `ConstantTypeNode` carries `{ type: TypeExpressionNode } & JsDocData` and `ConstantDeclaration` carries that node; `isConstantDeclaration` guards it.
  ```

- Run `npm install` from `$PURRCEPTION/` to sync `package-lock.json`.

### Step `2 / 5` — Commit `release-lang-ts`

---

#### Commit: `release-lang-ts`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
release(lang-ts): 0.2.0.

- Widen isTypeDeclaration to include interfaces; add isTypeAliasDeclaration.
- Add the constant declaration kind.
```

Stage only `libs/lang-ts/package.json`, `libs/lang-ts/CHANGELOG.md`, and `package-lock.json`. Do not publish.

Run the pre-commit verification:

```bash
cd $PURRCEPTION && npm run ci && npm run peer:check
```

The pre-commit hook runs `npm run clean`, `npm run extract`, `npm run peer:check`, and `npm run ci` at the repository root; they must pass for the commit to be created.

### Step `3 / 5` — Release `@purrception/lang-ts-extract@0.2.0`

- In `$EXTRACT/package.json`:
  - set `"version": "0.2.0"`;
  - set `"@purrception/lang-ts": "0.2.0"` (exact pin, replacing `0.1.1`).
- In `$EXTRACT/CHANGELOG.md`: add a new section above `## 0.1.1`:

  ```md
  ## 0.2.0

  ### Added

  - **Constants extraction** — `ProgramAPI.extractConstants(files?)` and `extractConstantsFromProgram` extract exported `UPPER_SNAKE_CASE` constants from `constants.ts` files as `constant` declarations, deriving the type from an explicit annotation, a `@type` JSDoc tag, simple literal inference (primitives, arrays, `new Set<string>(...)`, `new Set([...])`), or `unknown`. Non-`constants.ts` files, non-exported declarations, and non-`UPPER_SNAKE_CASE` names are ignored.

  ### Fixed

  - **JSDoc on interface declarations** — `extractTypeFromDeclaration` forwards JSDoc to `extractInterfaceDeclaration`, which spreads `description`, `templateTags`, and `tags` into the node.
  - **JSDoc on typed arrow-const functions** — `extractFunctionFromDeclaration` spreads `description`, `templateTags`, and `tags` into the explicit-type node.

  ### Changed

  - **Dependency pin** — pin `@purrception/lang-ts@0.2.0`.
  ```

- Run `npm install` from `$PURRCEPTION/` to sync `package-lock.json`.

### Step `4 / 5` — Commit `release-lang-ts-extract`

---

#### Commit: `release-lang-ts-extract`

**Policy:** NOPUSH — Agent MUST create the commit and proceed to the next step but MUST NOT push to the remote repository.

**Message:**

```text
release(lang-ts-extract): 0.2.0.

- Pin @purrception/lang-ts@0.2.0.
- Add constant extraction; preserve declaration JSDoc.
```

Stage only `cli/lang-ts-extract/package.json`, `cli/lang-ts-extract/CHANGELOG.md`, and `package-lock.json`. Do not publish.

### Step `5 / 5` — Final verification of the publish pause

Confirm nothing was published (both packages should still resolve only to the previous published version on npm):

```bash
npm view @purrception/lang-ts@0.2.0 version 2>&1 || true
npm view @purrception/lang-ts-extract@0.2.0 version 2>&1 || true
```

Both commands must fail with a not-found/404 response. Do not run `npm publish` in this iteration: the user publishes after reviewing the commits, and the purrfiles plan starts only after both `0.2.0` packages are published.

## Final Verification

- Verify that commits have been executed and not pushed according to the commits' policy (`NOPUSH`).
- Verify that `npm run ci` and `npm run peer:check` pass at `$PURRCEPTION/` root.
- Verify `$LANG_TS/package.json` is `0.2.0`, `$EXTRACT/package.json` is `0.2.0` and pins `@purrception/lang-ts` to `0.2.0`, both CHANGELOGs have their `## 0.2.0` sections, and `package-lock.json` is committed in sync.
- Verify that neither package was published (`npm view` 404s for `0.2.0`).
- Report according to the "How to Report Back to the Delegator" instructions.
