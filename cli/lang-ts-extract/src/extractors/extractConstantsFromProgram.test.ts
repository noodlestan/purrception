import { describe, expect, it } from 'vitest';

import { createFixtureProgram } from '../test/helpers/program/createFixtureProgram.js';

import { extractConstantsFromProgram } from './extractConstantsFromProgram.js';

describe('extractConstantsFromProgram', () => {
	it('WHEN extracting constants THEN returns only exported UPPER_SNAKE_CASE constants', async () => {
		const program = await createFixtureProgram(['constants.ts']);

		const constants = extractConstantsFromProgram(program.files['constants.ts']);

		expect(constants.map(constant => constant.name)).toEqual([
			'BLOCK_TYPES',
			'TYPED_TYPES',
			'WORDS',
			'COUNT',
			'ENABLED',
			'PARSERS',
			'JSDOC_TYPES',
			'OPAQUE',
			'REEXPORTED',
		]);
		for (const constant of constants) {
			expect(constant.kind).toBe('constant');
			expect(constant.private).toBe(false);
		}
	});

	it('WHEN extracting a non-constants file THEN returns no constants', async () => {
		const program = await createFixtureProgram(['other.ts']);

		const constants = program.extractConstants('other.ts');

		expect(constants).toEqual([]);
	});

	it('WHEN constants have annotations, JSDoc types, or literals THEN derives their types', async () => {
		const program = await createFixtureProgram(['constants.ts']);

		const constants = program.extractConstants();
		const byName = Object.fromEntries(constants.map(constant => [constant.name, constant]));

		expect(byName.BLOCK_TYPES?.node.type).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'string' }],
		});
		expect(byName.TYPED_TYPES?.node.type).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'string' }],
		});
		expect(byName.WORDS?.node.type).toEqual({
			kind: 'array',
			elements: { kind: 'primitive', primitive: 'string' },
		});
		expect(byName.COUNT?.node.type).toEqual({ kind: 'primitive', primitive: 'number' });
		expect(byName.ENABLED?.node.type).toEqual({ kind: 'primitive', primitive: 'boolean' });
		expect(byName.PARSERS?.node.type).toEqual({
			kind: 'array',
			elements: { kind: 'ref', ref: 'ParserFactory', params: undefined },
		});
		expect(byName.JSDOC_TYPES?.node.type).toEqual({
			kind: 'ref',
			ref: 'Set',
			params: [{ kind: 'primitive', primitive: 'string' }],
		});
		expect(byName.OPAQUE?.node.type).toEqual({ kind: 'primitive', primitive: 'unknown' });
	});

	it('WHEN extracting constants with JSDoc THEN captures description, template tags, and tags', async () => {
		const program = await createFixtureProgram(['constants.ts']);

		const constants = program.extractConstants();
		const blockTypes = constants.find(constant => constant.name === 'BLOCK_TYPES');

		expect(blockTypes?.node.description).toBe('Block type names.');
		expect(blockTypes?.node.templateTags).toEqual({ T: 'Block type.' });
		expect(blockTypes?.node.tags).toEqual({ deprecated: 'Use TYPED_TYPES instead.' });
	});
});
