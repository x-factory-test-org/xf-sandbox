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

/**
 * Returns the most frequently occurring number. On a tie between values with
 * the same count, the smallest value wins. Throws on an empty array.
 */
export function mode(numbers: number[]): number {
  if (numbers.length === 0) throw new Error("Empty array");
  const counts = new Map<number, number>();
  let best = numbers[0];
  let bestCount = 0;
  for (const value of numbers) {
    const count = (counts.get(value) ?? 0) + 1;
    counts.set(value, count);
    if (count > bestCount || (count === bestCount && value < best)) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}
