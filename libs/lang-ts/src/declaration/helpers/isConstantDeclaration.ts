import type { DeclaredSymbol } from '@purrception/primitives';

import { PurrceptionLanguageId } from '../../constants.js';
import type { ConstantDeclaration } from '../types.js';

export function isConstantDeclaration(dec?: DeclaredSymbol): dec is ConstantDeclaration {
	return (
		typeof dec !== 'undefined' &&
		dec.lang === PurrceptionLanguageId &&
		'kind' in dec &&
		dec.kind === 'constant'
	);
}
