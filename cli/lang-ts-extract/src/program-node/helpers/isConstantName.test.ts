import { describe, expect, it } from 'vitest';

import { isConstantName } from './isConstantName.js';

describe('isConstantName', () => {
	it('GIVEN valid UPPER_SNAKE_CASE names THEN returns true', () => {
		expect(isConstantName('BLOCK_TYPES')).toBe(true);
		expect(isConstantName('A')).toBe(true);
		expect(isConstantName('A1_B2')).toBe(true);
	});

	it('GIVEN invalid names THEN returns false', () => {
		expect(isConstantName('notAConstant')).toBe(false);
		expect(isConstantName('BLOCK-TYPES')).toBe(false);
		expect(isConstantName('_PRIVATE')).toBe(false);
		expect(isConstantName('BLOCK_TYPES_')).toBe(false);
		expect(isConstantName('BLOCK__TYPES')).toBe(false);
		expect(isConstantName('')).toBe(false);
	});
});
