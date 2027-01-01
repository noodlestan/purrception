import type { ParserFactory } from './functions.js';

/**
 * Block type names.
 *
 * @template T Block type.
 * @deprecated Use TYPED_TYPES instead.
 */
export const BLOCK_TYPES = new Set(['paragraph', 'code']);

/**
 * Typed block type names.
 */
export const TYPED_TYPES = new Set<string>(['paragraph']);

/**
 * Sample words.
 */
export const WORDS = ['alpha', 'beta'];

/**
 * Sample count.
 */
export const COUNT = 42;

/**
 * Sample flag.
 */
export const ENABLED = true;

/**
 * Registered parser factories.
 */
export const PARSERS: ParserFactory[] = [];

/**
 * Types declared through JSDoc.
 *
 * @type {Set<string>}
 */
export const JSDOC_TYPES = new Set(['paragraph']);

function createOpaque(): Record<string, unknown> {
	return {};
}

/**
 * Opaque value.
 */
export const OPAQUE = createOpaque();

const PRIVATE_CONSTANT = 1;

export { PRIVATE_CONSTANT as REEXPORTED };

export const notAConstant = 1;
