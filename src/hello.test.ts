import { describe, expect, test } from "bun:test";

describe("HELLO.md", () => {
  test("first line says Hello from X-Factory", async () => {
    const text = await Bun.file(new URL("../HELLO.md", import.meta.url)).text();
    expect(text.split("\n")[0]).toContain("Hello from X-Factory");
  });
});
