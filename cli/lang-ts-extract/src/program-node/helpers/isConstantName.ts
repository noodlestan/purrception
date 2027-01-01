import { CONSTANT_NAME_PATTERN } from '../../constants.js';

/**
 * Tells whether a name follows the `UPPER_SNAKE_CASE` convention required for
 * exported constants.
 */
export function isConstantName(name: string): boolean {
	return CONSTANT_NAME_PATTERN.test(name);
}
