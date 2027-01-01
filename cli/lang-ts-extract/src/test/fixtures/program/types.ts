/**
 * Base identity for fixture types.
 */
export type Base = {
	id: string;
};

/**
 * Sample entity used to exercise interface extraction.
 *
 * @template T Sample item type.
 * @deprecated Use Alias instead.
 */
export interface Sample<T> extends Base {
	/** Display name. */
	name: T;
	/** Optional item count. */
	count?: number;
	/** Readonly flag. */
	readonly flag: boolean;
	[key: string]: unknown;
}

/**
 * Sample alias used to exercise type alias extraction.
 */
export type Alias = {
	value: number;
};

/**
 * List of entries used as a generic type argument.
 */
export type List = {
	items: string[];
};

/**
 * Union of literal values.
 */
export type RichUnion = 'alpha' | 'beta';

/**
 * Intersection of fixture types.
 */
export type RichIntersection = Base & Alias;

/**
 * Tuple of primitive values.
 */
export type RichTuple = [string, number];

/**
 * Array type using the shorthand syntax.
 */
export type RichArray = string[];

/**
 * Array type using the generic syntax.
 */
export type RichGenericArray = Array<string>;

/**
 * Function type with a parameter and a return type.
 */
export type RichFunction = (input: string) => number;

/**
 * Template literal type.
 */
export type RichTemplateLiteral = `prefix-${string}`;

/**
 * Conditional type.
 */
export type RichConditional<T> = T extends Array<infer Item> ? Item : never;

/**
 * Mapped type over an input type.
 */
export type RichMapped<T> = {
	readonly [K in keyof T]?: T[K];
};

/**
 * Picked type members.
 */
export type RichPick = Pick<Base, 'id'>;

/**
 * Omitted type members.
 */
export type RichOmit = Omit<Base, 'id'>;

/**
 * Operator type expression using keyof.
 */
export type RichKeyof = keyof Base;

/**
 * Literal type value.
 */
export type RichLiteral = 'literal';

/**
 * Generic type reference.
 */
export type RichGenericRef = Record<string, List>;
