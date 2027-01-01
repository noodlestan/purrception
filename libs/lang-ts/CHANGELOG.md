# CHANGELOG

## 0.2.0

### Changed

- **`isTypeDeclaration` matches interfaces** — the guard now returns `true` for both `kind === 'type'` and `kind === 'interface'`, matching its `TypeDeclaration` predicate. Use the new `isTypeAliasDeclaration` for alias-only checks.

### Added

- **`constant` declaration kind** — `DeclarationKind` includes `'constant'`; `ConstantTypeNode` carries `{ type: TypeExpressionNode } & JsDocData` and `ConstantDeclaration` carries that node; `isConstantDeclaration` guards it.

## 0.1.1

### Changed

- **Update dependencies** - Pin `@purrception/primitives@0.1.0`.
