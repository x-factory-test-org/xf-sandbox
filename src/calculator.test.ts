import { describe, expect, test } from "bun:test";
import { add, divide, mode, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("mode finds the most frequent number", () => expect(mode([1, 2, 2])).toBe(2));
  test("mode refuses an empty array", () => expect(() => mode([])).toThrow("Empty array"));
  test("mode returns the smallest value on a tie", () => expect(mode([3, 3, 1, 1])).toBe(1));
});
