import { describe, expect, test } from "bun:test";
import { add, cubeRoot, divide, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("cube root of 27 is 3", () => expect(cubeRoot(27)).toBe(3));
  test("cube root of 0 is 0", () => expect(cubeRoot(0)).toBe(0));
  test("cube root of -8 is -2", () => expect(cubeRoot(-8)).toBe(-2));
});
