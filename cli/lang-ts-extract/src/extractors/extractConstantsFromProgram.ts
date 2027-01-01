import type { ConstantDeclaration } from '@purrception/lang-ts';

import { type ProgramFileAPI } from '../program/index.js';
import { extractConstantFromDeclaration } from '../program-node/index.js';

/**
 * Extracts all exported `UPPER_SNAKE_CASE` declarations from a `constants.ts` file.
 *
 * Constants in other files are ignored by the `constants.ts` convention gate.
 * Returned declarations carry a derived type (annotation, `@type` JSDoc, simple
 * literal inference, or `unknown`) and the declaration's JSDoc metadata.
 */
export function extractConstantsFromProgram(program: ProgramFileAPI): ConstantDeclaration[] {
	const maybeConstants = program
		.constants()
		.map(declaration => extractConstantFromDeclaration(program, declaration));

	return maybeConstants.filter((x): x is ConstantDeclaration => x !== undefined);
}
