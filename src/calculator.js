#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations:
 *   add (+)       - Addition
 *   subtract (-)  - Subtraction
 *   multiply (*)  - Multiplication
 *   divide (/)    - Division (division by zero returns an error)
 *   modulo (%)    - Remainder of a divided by b (modulo by zero returns an error)
 *   power (^)     - Base raised to an exponent
 *   sqrt          - Square root (negative numbers return an error)
 *
 * Usage: node src/calculator.js <operation> <a> [b]
 * Example: node src/calculator.js add 2 3   # prints 5
 * Example: node src/calculator.js sqrt 9    # prints 3
 */

// Addition: returns a + b
function add(a, b) {
  return a + b;
}

// Subtraction: returns a - b
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns a * b
function multiply(a, b) {
  return a * b;
}

// Division: returns a / b; throws a clear error when b is zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Error: division by zero is not allowed');
  }
  return a / b;
}

// Modulo: returns the remainder of a / b; throws a clear error when b is zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Error: modulo by zero is not allowed');
  }
  return a % b;
}

// Power: returns base raised to the exponent
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// Square root: returns the square root of n; throws for negative numbers
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Error: square root of a negative number is not allowed');
  }
  return Math.sqrt(n);
}

const operations = {
  add,
  '+': add,
  subtract,
  '-': subtract,
  multiply,
  '*': multiply,
  x: multiply,
  divide,
  '/': divide,
  modulo,
  '%': modulo,
  power,
  '^': power,
  sqrt: squareRoot,
};

// Operations that take a single operand
const unary = new Set([squareRoot]);

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];

  const needsB = fn && !unary.has(fn);
  if (!fn || rawA === undefined || (needsB && rawB === undefined)) {
    console.error('Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>\n       node src/calculator.js sqrt <n>');
    return 1;
  }

  const a = Number(rawA);
  const b = needsB ? Number(rawB) : undefined;
  if (Number.isNaN(a) || (needsB && Number.isNaN(b))) {
    console.error('Error: operands must be numbers');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(err.message);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
