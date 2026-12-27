import { describe, expect, test } from "bun:test";
import { add, divide, multiply, remainder, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("remainder of 7 by 3 is 1", () => expect(remainder(7, 3)).toBe(1));
  test("remainder of 6 by 3 is 0", () => expect(remainder(6, 3)).toBe(0));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
});
