/** Adds two numbers. */
export function add(a: number, b: number): number {
  return a + b;
}

/** Subtracts b from a. */
export function subtract(a: number, b: number): number {
  return a - b;
}

/** Multiplies two numbers. */
export function multiply(a: number, b: number): number {
  return a * b;
}

/** Divides a by b. Throws on division by zero. */
export function divide(a: number, b: number): number {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

/** Averages the numbers. Throws on an empty list. */
export function average(numbers: number[]): number {
  if (numbers.length === 0) throw new Error("Empty list");
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
