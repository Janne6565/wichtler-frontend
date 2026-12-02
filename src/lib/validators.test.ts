import { isNameTooLong, normaliseCode, parseBudget, passwordsMatch } from "./validators";

describe("validators", () => {
  it("parses budgets with comma or dot", () => {
    expect(parseBudget("20")).toBe(20);
    expect(parseBudget("12,5")).toBe(12.5);
    expect(parseBudget("12.50")).toBe(12.5);
    expect(parseBudget("")).toBeNull();
    expect(parseBudget("zwanzig")).toBeNull();
    expect(parseBudget("1.234")).toBeNull();
  });

  it("normalises typed invite codes", () => {
    expect(normaliseCode("  Frosty - Otter ")).toBe("frosty-otter");
    expect(normaliseCode("frosty otter")).toBe("frosty-otter");
  });

  it("requires a non-empty match", () => {
    expect(passwordsMatch("", "")).toBe(false);
    expect(passwordsMatch("tannenduft", "tannenduft")).toBe(true);
  });

  it("limits names to 40 characters after trimming", () => {
    expect(isNameTooLong(`  ${"a".repeat(40)}  `)).toBe(false);
    expect(isNameTooLong("a".repeat(41))).toBe(true);
  });
});
