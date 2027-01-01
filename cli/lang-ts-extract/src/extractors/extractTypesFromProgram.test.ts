import type { InterfaceDeclaration } from '@purrception/lang-ts';
import { describe, expect, it } from 'vitest';

import { createFixtureProgram } from '../test/helpers/program/createFixtureProgram.js';

import { extractTypesFromProgram } from './extractTypesFromProgram.js';

describe('extractTypesFromProgram', () => {
	it('WHEN extracting a type alias THEN preserves its JSDoc description', async () => {
		const program = await createFixtureProgram(['types.ts']);

		const types = extractTypesFromProgram(program.files['types.ts']);
		const alias = types.find(type => type.name === 'Alias');

		expect(alias).toBeDefined();
		expect(alias?.node.description).toBe('Sample alias used to exercise type alias extraction.');
	});

	it('WHEN extracting an interface THEN returns an interface declaration with its members', async () => {
		const program = await createFixtureProgram(['types.ts']);

		const types = extractTypesFromProgram(program.files['types.ts']);
		const sample = types.find(
			(type): type is InterfaceDeclaration => type.name === 'Sample' && type.kind === 'interface',
		);

		expect(sample?.kind).toBe('interface');
		expect(sample?.node.members.name?.type).toMatchObject({
			kind: 'ref',
			ref: 'T',
		});
		expect(sample?.node.members.name?.description).toBe('Display name.');
	});

	it('WHEN extracting an interface THEN preserves its JSDoc description, template tags, and tags', async () => {
		const program = await createFixtureProgram(['types.ts']);

		const types = extractTypesFromProgram(program.files['types.ts']);
		const sample = types.find(type => type.name === 'Sample');

		expect(sample?.node.description).toBe('Sample entity used to exercise interface extraction.');
		expect(sample?.node.templateTags).toEqual({ T: 'Sample item type.' });
		expect(sample?.node.tags).toEqual({ deprecated: 'Use Alias instead.' });
	});

	it('WHEN extracting rich type forms THEN returns every expected type name', async () => {
		const program = await createFixtureProgram(['types.ts']);

		const types = extractTypesFromProgram(program.files['types.ts']);

		expect(types.map(type => type.name)).toEqual([
			'Base',
			'Sample',
			'Alias',
			'List',
			'RichUnion',
			'RichIntersection',
			'RichTuple',
			'RichArray',
			'RichGenericArray',
			'RichFunction',
			'RichTemplateLiteral',
			'RichConditional',
			'RichMapped',
			'RichPick',
			'RichOmit',
			'RichKeyof',
			'RichLiteral',
			'RichGenericRef',
		]);
	});
});
