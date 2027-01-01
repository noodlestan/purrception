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
