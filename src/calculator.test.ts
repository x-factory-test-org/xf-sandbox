import { describe, expect, test } from "bun:test";
import { add, divide, maximum, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("maximizes 2 and 5", () => expect(maximum(2, 5)).toBe(5));
  test("maximizes -1 and -4", () => expect(maximum(-1, -4)).toBe(-1));
  test("maximizes equal numbers", () => expect(maximum(3, 3)).toBe(3));
});
