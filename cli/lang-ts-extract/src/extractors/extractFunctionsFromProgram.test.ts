import { describe, expect, it } from 'vitest';

import { createFixtureProgram } from '../test/helpers/program/createFixtureProgram.js';

import { extractFunctionsFromProgram } from './extractFunctionsFromProgram.js';

describe('extractFunctionsFromProgram', () => {
	it('WHEN extracting a function declaration THEN captures its name, params, returns, and description', async () => {
		const program = await createFixtureProgram(['functions.ts']);

		const functions = extractFunctionsFromProgram(program.files['functions.ts']);
		const declared = functions.find(fn => fn.name === 'declared');

		expect(declared?.name).toBe('declared');
		expect(declared?.node).toMatchObject({
			kind: 'function',
			description: 'Parses a declared input.',
			params: [
				{
					name: 'input',
					type: { kind: 'primitive', primitive: 'string' },
				},
			],
			returns: {
				type: { kind: 'ref', ref: 'Parsed' },
			},
		});
	});

	it('WHEN extracting a plain arrow const THEN synthesizes a function node', async () => {
		const program = await createFixtureProgram(['functions.ts']);

		const functions = extractFunctionsFromProgram(program.files['functions.ts']);
		const plain = functions.find(fn => fn.name === 'plain');

		expect(plain?.node).toMatchObject({
			kind: 'function',
			description: 'Parses a plain arrow input.',
			params: [
				{
					name: 'input',
					type: { kind: 'primitive', primitive: 'string' },
				},
			],
			returns: {
				type: { kind: 'ref', ref: 'Parsed' },
			},
		});
	});

	it('WHEN extracting a typed arrow const THEN returns a ref node with the declared type name', async () => {
		const program = await createFixtureProgram(['functions.ts']);

		const functions = extractFunctionsFromProgram(program.files['functions.ts']);
		const typed = functions.find(fn => fn.name === 'typed');

		expect(typed?.node.kind).toBe('ref');
		expect(typed?.node).toMatchObject({ kind: 'ref', ref: 'ParserFactory' });
	});

	it('WHEN extracting a typed arrow const THEN preserves its JSDoc description, template tags, and tags', async () => {
		const program = await createFixtureProgram(['functions.ts']);

		const functions = extractFunctionsFromProgram(program.files['functions.ts']);
		const typed = functions.find(fn => fn.name === 'typed');

		expect(typed?.node).toMatchObject({
			kind: 'ref',
			ref: 'ParserFactory',
			description: 'Creates a typed parser.',
			templateTags: { T: 'Parser type.' },
			tags: { deprecated: 'Use plain instead.' },
		});
	});

	it('WHEN extracting a function with JSDoc tags THEN captures param, returns, and other tags', async () => {
		const program = await createFixtureProgram(['functions.ts']);

		const functions = extractFunctionsFromProgram(program.files['functions.ts']);
		const annotated = functions.find(fn => fn.name === 'annotated');

		expect(annotated?.node).toMatchObject({
			kind: 'function',
			description: 'Parses an annotated input.',
			params: [{ name: 'input', description: 'Raw input value.' }],
			returns: { description: 'Parsed result.' },
			tags: { deprecated: 'Use declared instead.' },
		});
	});
});
