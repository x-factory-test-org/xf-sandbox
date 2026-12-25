import { describe, expect, test } from "bun:test";
import { add, divide, hypotenuse, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("hypotenuse of a 3-4 right triangle is 5", () => expect(hypotenuse(3, 4)).toBe(5));
  test("hypotenuse of a 5-12 right triangle is 13", () => expect(hypotenuse(5, 12)).toBe(13));
  test("hypotenuse of a degenerate 0-0 triangle is 0", () => expect(hypotenuse(0, 0)).toBe(0));
});
