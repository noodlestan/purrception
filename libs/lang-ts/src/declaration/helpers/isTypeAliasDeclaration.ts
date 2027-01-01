import type { DeclaredSymbol } from '@purrception/primitives';

import { PurrceptionLanguageId } from '../../constants.js';
import type { TypeExpressionDeclaration } from '../types.js';

export function isTypeAliasDeclaration(dec?: DeclaredSymbol): dec is TypeExpressionDeclaration {
	return (
		typeof dec !== 'undefined' &&
		dec.lang === PurrceptionLanguageId &&
		'kind' in dec &&
		dec.kind === 'type'
	);
}
