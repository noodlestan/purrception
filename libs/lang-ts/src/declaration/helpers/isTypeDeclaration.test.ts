import type { DeclaredSymbol } from '@purrception/primitives';
import { describe, expect, it } from 'vitest';

import { PurrceptionLanguageId } from '../../constants.js';
import type {
	ComponentDeclaration,
	FunctionDeclaration,
	InterfaceDeclaration,
	TypeExpressionDeclaration,
} from '../types.js';

import { isTypeDeclaration } from './isTypeDeclaration.js';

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

function makeKindDeclarationFixture(kind: string): DeclaredSymbol {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Sample',
		private: false,
		kind,
	} as DeclaredSymbol;
}

function makeForeignDeclarationFixture(): DeclaredSymbol {
	return {
		at: 'types.ts:1',
		lang: '@other/lang',
		name: 'Foreign',
		private: false,
		kind: 'type',
	} as DeclaredSymbol;
}

function makeKindlessDeclarationFixture(): DeclaredSymbol {
	return {
		at: 'types.ts:1',
		lang: PurrceptionLanguageId,
		name: 'Kindless',
		private: false,
	};
}

describe('isTypeDeclaration', () => {
	it('GIVEN a type alias declaration THEN returns true', () => {
		const declaration = makeTypeAliasDeclarationFixture();

		const result = isTypeDeclaration(declaration);

		expect(result).toBe(true);
	});

	it('GIVEN an interface declaration THEN returns true', () => {
		const declaration = makeInterfaceDeclarationFixture();

		const result = isTypeDeclaration(declaration);

		expect(result).toBe(true);
	});

	it('GIVEN a function, component, or constant declaration THEN returns false', () => {
		const functionDeclaration = makeFunctionDeclarationFixture();
		const componentDeclaration = makeComponentDeclarationFixture();
		const constantDeclaration = makeKindDeclarationFixture('constant');

		expect(isTypeDeclaration(functionDeclaration)).toBe(false);
		expect(isTypeDeclaration(componentDeclaration)).toBe(false);
		expect(isTypeDeclaration(constantDeclaration)).toBe(false);
	});

	it('GIVEN a declaration from another language THEN returns false', () => {
		const declaration = makeForeignDeclarationFixture();

		const result = isTypeDeclaration(declaration);

		expect(result).toBe(false);
	});

	it('GIVEN a declaration without kind THEN returns false', () => {
		const declaration = makeKindlessDeclarationFixture();

		const result = isTypeDeclaration(declaration);

		expect(result).toBe(false);
	});

	it('GIVEN undefined THEN returns false', () => {
		const result = isTypeDeclaration(undefined);

		expect(result).toBe(false);
	});
});
