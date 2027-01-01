import path from 'node:path';

import ts from 'typescript';

import { CONSTANTS_FILE_STEM } from '../../constants.js';

/**
 * Lists candidate constant declarations in a source file.
 *
 * Only `constants.ts` files may declare constants, and only non-function
 * variable declarations qualify (arrow and function expressions belong to
 * function extraction).
 */
export function getProgramConstants(sourceFile: ts.SourceFile): ts.VariableDeclaration[] {
	const fileStem = path.parse(sourceFile.fileName).name;
	if (fileStem !== CONSTANTS_FILE_STEM) {
		return [];
	}

	const out: ts.VariableDeclaration[] = [];

	const visit = (node: ts.Node) => {
		if (ts.isVariableStatement(node)) {
			for (const decl of node.declarationList.declarations) {
				const init = decl.initializer;
				if (init && (ts.isArrowFunction(init) || ts.isFunctionExpression(init))) {
					continue;
				}
				out.push(decl);
			}
		} else {
			ts.forEachChild(node, visit);
		}
	};

	visit(sourceFile);
	return out;
}
