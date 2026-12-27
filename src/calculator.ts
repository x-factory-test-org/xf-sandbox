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

/** Keeps value between low and high. Bounds are swapped when low is above high. */
export function clamp(value: number, low: number, high: number): number {
  const lo = Math.min(low, high);
  const hi = Math.max(low, high);
  return Math.min(Math.max(value, lo), hi);
}
