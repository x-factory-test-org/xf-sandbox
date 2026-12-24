import { describe, expect, test } from "bun:test";
import { add, divide, multiply, roundTo, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("rounds down below the half", () => expect(roundTo(2.4)).toBe(2));
  test("rounds a half to the nearest even", () => expect(roundTo(2.5)).toBe(2));
  test("rounds an odd-half up to the nearest even", () => expect(roundTo(3.5)).toBe(4));
});
