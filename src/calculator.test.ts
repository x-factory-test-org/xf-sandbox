import { describe, expect, test } from "bun:test";
import { add, divide, minimum, multiply, subtract } from "./calculator.ts";

describe("calculator", () => {
  test("adds", () => expect(add(2, 3)).toBe(5));
  test("subtracts", () => expect(subtract(5, 3)).toBe(2));
  test("multiplies", () => expect(multiply(4, 3)).toBe(12));
  test("divides", () => expect(divide(12, 4)).toBe(3));
  test("refuses division by zero", () => expect(() => divide(1, 0)).toThrow("Division by zero"));
  test("minimum returns the smaller number", () => expect(minimum(2, 5)).toBe(2));
  test("minimum handles negative numbers", () => expect(minimum(-1, -4)).toBe(-4));
});
