import { describe, expect, test } from "bun:test";
import { add, divide, multiply, square, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("squares a positive number", () => expect(square(3)).toBe(9));
  test("squares a negative number", () => expect(square(-2)).toBe(4));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
});
