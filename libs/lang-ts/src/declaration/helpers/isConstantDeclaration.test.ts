import type { DeclaredSymbol } from '@purrception/primitives';
import { describe, expect, it } from 'vitest';

import { PurrceptionLanguageId } from '../../constants.js';
import type {
	ComponentDeclaration,
	ConstantDeclaration,
	FunctionDeclaration,
	InterfaceDeclaration,
	TypeExpressionDeclaration,
} from '../types.js';

import { isConstantDeclaration } from './isConstantDeclaration.js';

function makeConstantDeclarationFixture(): ConstantDeclaration {
	return {
		at: 'constants.ts:1',
		lang: PurrceptionLanguageId,
		name: 'SAMPLE',
		private: false,
		kind: 'constant',
		node: {
			type: {
				kind: 'ref',
				ref: 'string',
			},
		},
	};
}

function makeTypeAliasDeclarationFixture(): TypeExpressionDeclaration {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Alias',
		private: false,
		kind: 'type',
		node: {
			kind: 'ref',
			ref: 'string',
		},
	};
}

function makeInterfaceDeclarationFixture(): InterfaceDeclaration {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Sample',
		private: false,
		kind: 'interface',
		node: {
			members: {},
		},
	};
}

function makeFunctionDeclarationFixture(): FunctionDeclaration {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'run',
		private: false,
		kind: 'function',
		node: {
			kind: 'ref',
			ref: 'void',
		},
	};
}

function makeComponentDeclarationFixture(): ComponentDeclaration {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Button',
		private: false,
		kind: 'component',
		node: {
			kind: 'component',
			funcNode: {
				kind: 'ref',
				ref: 'void',
			},
			props: undefined,
		},
	};
}

function makeForeignDeclarationFixture(): DeclaredSymbol {
	return {
		at: 'constants.ts:1',
		lang: '@other/lang',
		name: 'Foreign',
		private: false,
		kind: 'constant',
	} as DeclaredSymbol;
}

function makeKindlessDeclarationFixture(): DeclaredSymbol {
	return {
		at: 'constants.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Kindless',
		private: false,
	};
}

describe('isConstantDeclaration', () => {
	it('GIVEN a constant declaration THEN returns true', () => {
		const declaration = makeConstantDeclarationFixture();

		const result = isConstantDeclaration(declaration);

		expect(result).toBe(true);
	});

	it('GIVEN a type, interface, function, or component declaration THEN returns false', () => {
		const typeAliasDeclaration = makeTypeAliasDeclarationFixture();
		const interfaceDeclaration = makeInterfaceDeclarationFixture();
		const functionDeclaration = makeFunctionDeclarationFixture();
		const componentDeclaration = makeComponentDeclarationFixture();

		expect(isConstantDeclaration(typeAliasDeclaration)).toBe(false);
		expect(isConstantDeclaration(interfaceDeclaration)).toBe(false);
		expect(isConstantDeclaration(functionDeclaration)).toBe(false);
		expect(isConstantDeclaration(componentDeclaration)).toBe(false);
	});

	it('GIVEN a declaration from another language THEN returns false', () => {
		const declaration = makeForeignDeclarationFixture();

		const result = isConstantDeclaration(declaration);

		expect(result).toBe(false);
	});

	it('GIVEN a declaration without kind THEN returns false', () => {
		const declaration = makeKindlessDeclarationFixture();

		const result = isConstantDeclaration(declaration);

		expect(result).toBe(false);
	});

	it('GIVEN undefined THEN returns false', () => {
		const result = isConstantDeclaration(undefined);

		expect(result).toBe(false);
	});
});
