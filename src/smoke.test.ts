import { describe, expect, test } from "bun:test";

describe("smoke file", () => {
  test("SMOKE.md has a smoke run line for v0.0.0", async () => {
    const text = await Bun.file(new URL("../SMOKE.md", import.meta.url)).text();
    expect(text.split("\n")).toContain("Smoke run for v0.0.0");
  });
});
