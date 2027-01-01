/**
 * Factory that builds a named parser result.
 */
export type ParserFactory = () => {
	name: string;
};

/**
 * Result of parsing an input.
 */
export type Parsed = {
	value: number;
};

/**
 * Parses a declared input.
 */
export function declared(input: string): Parsed {
	return { value: input.length };
}

/**
 * Parses a plain arrow input.
 */
export const plain = (input: string): Parsed => ({ value: input.length });

/**
 * Creates a typed parser.
 *
 * @template T Parser type.
 * @deprecated Use plain instead.
 */
export const typed: ParserFactory = () => ({ name: 'typed' });

/**
 * Parses an annotated input.
 *
 * @param input Raw input value.
 * @returns Parsed result.
 * @deprecated Use declared instead.
 */
export function annotated(input: string): Parsed {
	return { value: input.length };
}
