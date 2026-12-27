import { describe, expect, test } from "bun:test";
import { add, clamp, divide, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));

  test("clamp keeps a value below the range at the lower bound", () =>
    expect(clamp(-5, 1, 10)).toBe(1));
  test("clamp passes a value inside the range through unchanged", () =>
    expect(clamp(5, 1, 10)).toBe(5));
  test("clamp keeps a value above the range at the upper bound", () =>
    expect(clamp(42, 1, 10)).toBe(10));
  test("clamp swaps inverted bounds", () => {
    expect(clamp(5, 10, 1)).toBe(5);
    expect(clamp(0, 10, 1)).toBe(1);
  });
});
