# Plan: Extraction Corrections (Purrception)

**ID:** `extraction-corrections`

**Status:** `DRAFT`

**Template:** `$DOMAINS/plans/templates/plan.tart`

**Skill:** `write-plan`

**Purpose:** Stop declaration JSDoc from being dropped during extraction, align `isTypeDeclaration` with its `TypeDeclaration` predicate, and add a `constant` declaration kind.

**Description:** Draft skeleton (2026-12-31) from the Art MD three-layer docs audit (corrections 1–3). Cross-repo programme registered in `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, "Programme — Extraction Corrections"); this is the purrception-owned plan (lang-ts + lang-ts-extract), tracked by `milestone-art-md-hello-world` Phase 4. Refinement (iterations/instructions) is delegated planning work — see that lot entry for the assignment.

## Mandatory Reading

::READ `$DOMAINS/plans/structures/plan.art` (Structure) — Describe the work-item changes through a series of iterations and commits with detailed instructions.

## Summary

Three root causes in `@purrception/lang-ts-extract`: (1) interface branch of `extractTypeFromDeclaration` discards extracted JSDoc; (2) typed arrow-const functions lose JSDoc because the explicit-type node is used without spreading it; (3) exported constants have no declaration kind and are filtered out by `getProgramFunctions`. Plus the `isTypeDeclaration` predicate/body mismatch in `@purrception/lang-ts`.

## Context

### Upstream Work

| Kind        | Path                                                                                                                                           | Role                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Parking Lot | `$ART_MD_PLANNING/_backlog/_parking-lot.md` (PENDING, Extraction Corrections programme)                                                        | Cross-repo tracker + dependency order + publish pauses                          |
| Audit       | `$ARTIFICIALS_WEB_PLANNING/_backlog/1-done/plan-non-module-entities/non-module-entities__audit-art-md-docs.md` (Cross-cutting corrections 1–3) | Diagnosed drop points with file/line evidence                                   |
| Milestone   | `$ARTIFICIALS_WEB_PLANNING/_roadmap/3-now/milestone-art-md-hello-word/milestone.md` Phase 4                                                    | Tracks this plan (no local milestone created in this repo, per user 2026-12-31) |

## Scope

### (Scope) Package: lang-ts

- Widen `isTypeDeclaration` to `kind === 'type' || kind === 'interface'` (matching its `dec is TypeDeclaration` predicate); add `isTypeAliasDeclaration` preserving current alias-only behaviour; migrate internal call sites (`resolveTypeRefNode`).
- Add `constant` to `DeclarationKind` and a `ConstantDeclaration` type: `node = { type: TypeExpressionNode } & JsDocData` (initializer contents deliberately not modelled).
- Breaking change (0.x): republish `lang-ts` after this plan's iterations.

### (Scope) Package: lang-ts-extract

- Pass extracted JSDoc into `extractInterfaceDeclaration` and spread into its node.
- Spread JSDoc fields into the explicit-type node in `extractFunctionFromDeclaration` (typed arrow consts).
- Extract constants: type derivation annotation → `@type` JSDoc → simple literal inference → `unknown` fallback; gate by convention (`constants.ts` files, `UPPER_SNAKE_CASE` exports — gate location to settle in refinement).
- Introduce a test harness (none exists in this package) with fixtures for interface, typed-arrow, and constant cases.

### Out of Scope

- File-bucket composition in consumers (`purrfiles` plan owns wiring), rendering (noodlestan-web/purrtrait plans).

## Work

### Next

Draft only — no iterations instructed yet. Next: contextualise and draft iterations/instructions with `write-plan` (delegated planning; assignment recorded in the md parking lot programme entry), then execute in order lang-ts guard split → JSDoc plumbing → constant kind, pausing for republish before downstream plans consume the new versions.

### Blockers

- None for drafting. Execution of downstream repo plans depends on this plan's published releases.
