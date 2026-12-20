# Primitives

The `@purrception/primitives` package provides core types for Purrception extraction pipelines: DocsTags, DocsData, ImportedSymbol, DeclaredSymbol, LanguageDeclaredSymbol, EntityDataBasePartial, EntityDataBase, EntityExtractContext, EntityExtractResult, AnonymousEntityProcessor, EntityDecorator, and the createEntityPartial helper.

## Recommended Reading

Agents SHOULD scan these files for definitions and resource locations when faced with uncertainty or ambiguity that may result from missing resources.

- `_guide.md` — this file: package overview, layout, and operating instructions.
- `README.md` — package readme.
- `reference/index.md` — package reference material.

## Package Layout

```
reference/          — package reference material
src/                — source code
```

## Records Management

This package does not maintain dedicated records; see the repository `_records/` for project and repository records.

## Knowledge References

This package maintains reference material at `reference/index.md`.

## Conventions

This package follows strict conventions.

::READ `../../_guide.md` for repository-wide conventions.

## Operating Instructions

### Operating Instructions: Setting Up

**Instructions:**

Run from the repository root (monorepo):

```bash
npm ci # to install dependencies.
```

### Operating Instructions: Verifying Step

**Instructions:**

Run from this package directory:

```bash
npm run lint:fix # to fix formatting issues automatically
npm run lint # to report other issues (prettier, eslint, tsc --noEmit)
npm run test # to run all tests
npm run build # to produce a full build
```
