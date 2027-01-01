import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import {
	type ProgramAPI,
	createProgram,
	createProgramFilesContext,
} from '../../../program/index.js';

const FIXTURE_DIR = fileURLToPath(new URL('../../fixtures/program/', import.meta.url));

/**
 * Builds a ProgramAPI over the fixture program files.
 *
 * Each entry in `files` is a filename resolved relative to
 * `src/test/fixtures/program/` and registered under the same key.
 */
export async function createFixtureProgram(files: string[]): Promise<ProgramAPI> {
	const ctx = createProgramFilesContext(FIXTURE_DIR, filename =>
		readFile(FIXTURE_DIR + filename, 'utf8'),
	);
	const entries = Object.fromEntries(files.map(file => [file, file]));

	return createProgram(ctx, entries);
}
