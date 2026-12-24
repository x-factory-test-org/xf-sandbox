import { describe, expect, test } from "bun:test";
import { slugify, titleCase, truncate } from "./strings.ts";

describe("slugify", () => {
  test("lowercases and turns non-alphanumeric runs into one dash, trimming edges", () => {
    expect(slugify("  Hello, World!  ")).toBe("hello-world");
    expect(slugify(" Hello, World! ")).toBe("hello-world");
  });
});

describe("truncate", () => {
  test("adds an ellipsis when the text is longer than max", () => {
    expect(truncate("abcdefghij", 6)).toBe("abc...");
  });

  test("returns the text unchanged when it fits within max", () => {
    expect(truncate("abc", 6)).toBe("abc");
  });

  test("throws when max is under 3", () => {
    expect(() => truncate("abc", 2)).toThrow("max must be at least 3");
  });
});

describe("titleCase", () => {
  test("capitalizes the first letter of every word", () => {
    expect(titleCase("the quick brown fox")).toBe("The Quick Brown Fox");
  });
});
