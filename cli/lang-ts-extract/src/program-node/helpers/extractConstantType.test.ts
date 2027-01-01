import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { extractConstantType } from './extractConstantType.js';

function parseDeclaration(source: string): ts.VariableDeclaration {
	const sourceFile = ts.createSourceFile(
		'constants.ts',
		source,
		ts.ScriptTarget.ESNext,
		true,
		ts.ScriptKind.TS,
	);
	const statement = sourceFile.statements.find(ts.isVariableStatement);
	const declaration = statement?.declarationList.declarations[0];
	if (!declaration) {
		throw new Error(`No variable declaration found in: ${source}`);
	}
	return declaration;
}

describe('extractConstantType', () => {
	it('GIVEN an explicit annotation THEN returns the extracted annotation type', () => {
		const declaration = parseDeclaration('/** @type {string} */\nexport const VALUES: number = 1;');

		const result = extractConstantType(declaration);

		expect(result).toEqual({ kind: 'primitive', primitive: 'number' });
	});

	it('GIVEN a JSDoc @type tag THEN returns the extracted JSDoc type', () => {
		const declaration = parseDeclaration(
			'/** @type {Set<string>} */\nexport const VALUES = new Set(["a"]);',
		);

		const result = extractConstantType(declaration);

		expect(result).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'string' }],
		});
	});

	it('GIVEN literal initializers THEN infers their primitive types', () => {
		expect(extractConstantType(parseDeclaration('export const VALUE = "alpha";'))).toEqual({
			kind: 'primitive',
			primitive: 'string',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = `alpha`;'))).toEqual({
			kind: 'primitive',
			primitive: 'string',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = 42;'))).toEqual({
			kind: 'primitive',
			primitive: 'number',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = -42;'))).toEqual({
			kind: 'primitive',
			primitive: 'number',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = +42;'))).toEqual({
			kind: 'primitive',
			primitive: 'number',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = true;'))).toEqual({
			kind: 'primitive',
			primitive: 'boolean',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = false;'))).toEqual({
			kind: 'primitive',
			primitive: 'boolean',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = 42n;'))).toEqual({
			kind: 'primitive',
			primitive: 'bigint',
		});
	});

	it('GIVEN unwrappable expressions THEN infers from the inner expression', () => {
		expect(extractConstantType(parseDeclaration('export const VALUE = ("alpha");'))).toEqual({
			kind: 'primitive',
			primitive: 'string',
		});
		expect(
			extractConstantType(parseDeclaration('export const VALUE = "alpha" as string;')),
		).toEqual({
			kind: 'primitive',
			primitive: 'string',
		});
		expect(
			extractConstantType(parseDeclaration('export const VALUE = "alpha" satisfies string;')),
		).toEqual({
			kind: 'primitive',
			primitive: 'string',
		});
	});

	it('GIVEN array initializers THEN infers homogeneous element types or unknown', () => {
		expect(extractConstantType(parseDeclaration('export const VALUE = ["a", "b"];'))).toEqual({
			kind: 'array',
			elements: { kind: 'primitive', primitive: 'string' },
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = ["a", 1];'))).toEqual({
			kind: 'array',
			elements: { kind: 'primitive', primitive: 'unknown' },
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = [];'))).toEqual({
			kind: 'array',
			elements: { kind: 'primitive', primitive: 'unknown' },
		});
	});

	it('GIVEN new expressions THEN infers type arguments or Set elements', () => {
		expect(
			extractConstantType(parseDeclaration('export const VALUE = new Map<string, number>();')),
		).toEqual({
			kind: 'ref',
			ref: 'Map',
			params: [
				{ kind: 'primitive', primitive: 'string' },
				{ kind: 'primitive', primitive: 'number' },
			],
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = new Set(["a"]);'))).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'string' }],
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = new Set([]);'))).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'unknown' }],
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = new Other();'))).toEqual({
			kind: 'primitive',
			primitive: 'unknown',
		});
	});

	it('GIVEN an unsupported or missing initializer THEN falls back to unknown', () => {
		expect(extractConstantType(parseDeclaration('export const VALUE = createValue();'))).toEqual({
			kind: 'primitive',
			primitive: 'unknown',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE;'))).toEqual({
			kind: 'primitive',
			primitive: 'unknown',
		});
		expect(extractConstantType(parseDeclaration('export const VALUE = 1 as unknown;'))).toEqual({
			kind: 'primitive',
			primitive: 'number',
		});
	});
});
