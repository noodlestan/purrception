# @purrception/lang-ts-extract

> Extract Typescript declaration into Purrception AST trees.

Generates lightweight and portable AST trees of declarations and JsDoc annotations.

This package is part of the [@purrception](../../README.md) toolkit.

## Development

Make sure you read the [@purrception README](../../README.md) first.

### Build Targets

This package is meant for use in Node.js environments. The entry point is built using `esbuild` pre-configured by [Workspace Tooling](https://github.com/noodlestan/workspace-tooling).

### Scripts

- **$** `npm run dev` — Watch mode for development
- **$** `npm run build` — Build the CLI package
- **$** `npm run build:types:esm` — Generate ESM type definitions
- **$** `npm run build:types:cjs` — Generate CJS type definitions
- **$** `npm run lint` — Check formatting, lint, and type check
- **$** `npm run lint:fix` — Fix formatting and lint issues
- **$** `npm run build:clean` — Remove build artifacts
- **$** `npm run ci` — Run CI pipeline
- **$** `npm run test` — Run tests

## License

Copyright (c) 2025 [Noodlestan](https://noodlestan.org/).

Published under an [MIT license](https://noodlestan.mit-license.org/).
