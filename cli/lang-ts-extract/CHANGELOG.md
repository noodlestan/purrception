# CHANGELOG

## 0.2.0

### Added

- **Constants extraction** — `ProgramAPI.extractConstants(files?)` and `extractConstantsFromProgram` extract exported `UPPER_SNAKE_CASE` constants from `constants.ts` files as `constant` declarations, deriving the type from an explicit annotation, a `@type` JSDoc tag, simple literal inference (primitives, arrays, `new Set<string>(...)`, `new Set([...])`), or `unknown`. Non-`constants.ts` files, non-exported declarations, and non-`UPPER_SNAKE_CASE` names are ignored.

### Fixed

- **JSDoc on interface declarations** — `extractTypeFromDeclaration` forwards JSDoc to `extractInterfaceDeclaration`, which spreads `description`, `templateTags`, and `tags` into the node.
- **JSDoc on typed arrow-const functions** — `extractFunctionFromDeclaration` spreads `description`, `templateTags`, and `tags` into the explicit-type node.

### Changed

- **Dependency pin** — pin `@purrception/lang-ts@0.2.0`.

## 0.1.1

### Changed

- **Update dependencies** - Pin `@purrception/lang-ts@0.1.1` and `@purrception/primitives@0.1.0`.
