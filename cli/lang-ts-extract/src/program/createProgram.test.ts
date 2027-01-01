import type { FunctionDeclaration, TypeDeclaration } from '@purrception/lang-ts';
import { describe, expect, it } from 'vitest';

import { createFixtureProgram } from '../test/helpers/program/createFixtureProgram.js';

describe('createProgram', () => {
	it('WHEN extracting file docs THEN returns the first JSDoc in the file', async () => {
		const program = await createFixtureProgram(['types.ts']);

		const docs = program.extractDocs('types.ts');

		expect(docs).toBeDefined();
		expect(docs?.description).toBe('Base identity for fixture types.');
	});

	it('WHEN extracting imported symbols THEN returns the imported declarations', async () => {
		const program = await createFixtureProgram(['constants.ts']);

		const imported = program.extractImportedSymbols();

		expect(imported).toHaveProperty('ParserFactory');
		expect(imported.ParserFactory?.name).toBe('ParserFactory');
		expect(imported.ParserFactory?.alias).toBe('ParserFactory');
	});

	it('WHEN indexing declared symbols THEN indexes declarations by name', async () => {
		const program = await createFixtureProgram(['functions.ts', 'types.ts']);

		const functions: FunctionDeclaration[] = program.extractFunctions('functions.ts');
		const types: TypeDeclaration[] = program.extractTypes('types.ts');

		const indexed = program.indexDeclaredSymbols(functions, types);

		expect(Object.keys(indexed)).toEqual([
			'declared',
			'plain',
			'typed',
			'annotated',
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
