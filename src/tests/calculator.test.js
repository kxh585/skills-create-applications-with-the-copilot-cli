const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('handles negative numbers', () => expect(add(-2, -3)).toBe(-5));
  test('handles mixed signs', () => expect(add(-2, 5)).toBe(3));
  test('adding zero is identity', () => expect(add(7, 0)).toBe(7));
  test('handles decimals', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('handles floating point error', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result can be negative', () => expect(subtract(4, 10)).toBe(-6));
  test('handles negative operands', () => expect(subtract(-4, -10)).toBe(6));
  test('subtracting zero is identity', () => expect(subtract(7, 0)).toBe(7));
  test('handles decimals', () => expect(subtract(1.5, 0.25)).toBeCloseTo(1.25));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('multiplying by zero gives zero', () => expect(multiply(5, 0)).toBe(0));
  test('multiplying by one is identity', () => expect(multiply(5, 1)).toBe(5));
  test('negative * positive is negative', () => expect(multiply(-3, 4)).toBe(-12));
  test('negative * negative is positive', () => expect(multiply(-3, -4)).toBe(12));
  test('handles decimals', () => expect(multiply(2.5, 4)).toBe(10));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('non-integer result', () => expect(divide(1, 4)).toBe(0.25));
  test('negative divisor', () => expect(divide(10, -2)).toBe(-5));
  test('negative / negative is positive', () => expect(divide(-10, -2)).toBe(5));
  test('zero divided by a number is zero', () => expect(divide(0, 5)).toBe(0));
  test('division by zero throws a clear error', () => {
    expect(() => divide(5, 0)).toThrow('division by zero');
  });
  test('zero divided by zero throws', () => {
    expect(() => divide(0, 0)).toThrow('division by zero');
  });
});

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('evenly divisible gives zero', () => expect(modulo(10, 5)).toBe(0));
  test('dividend smaller than divisor', () => expect(modulo(2, 5)).toBe(2));
  test('negative dividend keeps its sign', () => expect(modulo(-5, 2)).toBe(-1));
  test('negative divisor', () => expect(modulo(5, -2)).toBe(1));
  test('handles decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero modulo a number is zero', () => expect(modulo(0, 3)).toBe(0));
  test('modulo by zero throws a clear error', () => {
    expect(() => modulo(5, 0)).toThrow('modulo by zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent of zero gives one', () => expect(power(5, 0)).toBe(1));
  test('exponent of one is identity', () => expect(power(5, 1)).toBe(5));
  test('zero to the zero is one', () => expect(power(0, 0)).toBe(1));
  test('negative exponent gives a fraction', () => expect(power(2, -2)).toBe(0.25));
  test('negative base with odd exponent', () => expect(power(-2, 3)).toBe(-8));
  test('negative base with even exponent', () => expect(power(-2, 2)).toBe(4));
  test('fractional exponent is a root', () => expect(power(9, 0.5)).toBe(3));
});

describe('squareRoot', () => {
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('√0 = 0', () => expect(squareRoot(0)).toBe(0));
  test('√1 = 1', () => expect(squareRoot(1)).toBe(1));
  test('non-perfect square', () => expect(squareRoot(2)).toBeCloseTo(1.41421356));
  test('decimal input', () => expect(squareRoot(0.25)).toBe(0.5));
  test('negative number throws a clear error', () => {
    expect(() => squareRoot(-4)).toThrow('square root of a negative number');
  });
});
