import {
	type TypeExpressionNode,
	createPrimitiveNode,
	createTypeRefNode,
} from '@purrception/lang-ts';
import ts from 'typescript';

import { extractTypeExpression } from './extractTypeExpression.js';

function findJsDocTypeTag(node: ts.Node): ts.JSDocTypeTag | undefined {
	for (const jsDoc of ts.getJSDocCommentsAndTags(node)) {
		if (!ts.isJSDoc(jsDoc)) {
			continue;
		}
		for (const tag of jsDoc.tags ?? []) {
			if (ts.isJSDocTypeTag(tag)) {
				return tag;
			}
		}
	}
	return undefined;
}

function unwrapExpression(expression: ts.Expression): ts.Expression {
	if (
		ts.isParenthesizedExpression(expression) ||
		ts.isAsExpression(expression) ||
		ts.isSatisfiesExpression(expression)
	) {
		return unwrapExpression(expression.expression);
	}
	return expression;
}

function inferArrayElementType(
	expression: ts.ArrayLiteralExpression,
	inferElement: (element: ts.Expression) => TypeExpressionNode,
): TypeExpressionNode {
	if (expression.elements.length === 0) {
		return createPrimitiveNode('unknown');
	}
	const inferred = expression.elements.map(element => inferElement(element));
	const first = inferred[0] as TypeExpressionNode;
	const same = inferred.every(item => JSON.stringify(item) === JSON.stringify(first));
	return same ? first : createPrimitiveNode('unknown');
}

function inferLiteralType(expression: ts.Expression): TypeExpressionNode {
	const node = unwrapExpression(expression);

	if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
		return createPrimitiveNode('string');
	}
	if (ts.isNumericLiteral(node)) {
		return createPrimitiveNode('number');
	}
	if (
		ts.isPrefixUnaryExpression(node) &&
		(node.operator === ts.SyntaxKind.MinusToken || node.operator === ts.SyntaxKind.PlusToken) &&
		ts.isNumericLiteral(node.operand)
	) {
		return createPrimitiveNode('number');
	}
	if (node.kind === ts.SyntaxKind.TrueKeyword || node.kind === ts.SyntaxKind.FalseKeyword) {
		return createPrimitiveNode('boolean');
	}
	if (ts.isBigIntLiteral(node)) {
		return createPrimitiveNode('bigint');
	}
	if (ts.isArrayLiteralExpression(node)) {
		return {
			kind: 'array',
			elements: inferArrayElementType(node, inferLiteralType),
		};
	}
	if (ts.isNewExpression(node)) {
		if (node.typeArguments?.length) {
			return createTypeRefNode(
				node.expression.getText(),
				node.typeArguments.map(arg => extractTypeExpression(arg)),
			);
		}
		if (
			ts.isIdentifier(node.expression) &&
			node.expression.text === 'Set' &&
			node.arguments?.length === 1 &&
			ts.isArrayLiteralExpression(node.arguments[0] as ts.Expression)
		) {
			const element = inferArrayElementType(
				node.arguments[0] as ts.ArrayLiteralExpression,
				inferLiteralType,
			);
			return createTypeRefNode('Set', [element]);
		}
	}
	return createPrimitiveNode('unknown');
}

export function extractConstantType(declaration: ts.VariableDeclaration): TypeExpressionNode {
	if (declaration.type) {
		return extractTypeExpression(declaration.type);
	}
	const typeTag = findJsDocTypeTag(declaration);
	if (typeTag?.typeExpression) {
		return extractTypeExpression(typeTag.typeExpression.type);
	}
	if (declaration.initializer) {
		return inferLiteralType(declaration.initializer);
	}
	return createPrimitiveNode('unknown');
}
