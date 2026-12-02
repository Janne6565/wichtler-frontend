import { daysUntil, formatBudget, formatShortDateTime, formatTime, genitive, initial } from "./format";

describe("format", () => {
  it("formats whole and fractional budgets", () => {
    expect(formatBudget(20)).toBe("20\u00a0€");
    expect(formatBudget(12.5)).toBe("12,50\u00a0€");
  });

  it("formats times the way the design writes them", () => {
    expect(formatTime("18:00:00")).toBe("18 Uhr");
    expect(formatTime("09:30")).toBe("9:30 Uhr");
    expect(formatTime(null)).toBeNull();
  });

  it("formats a short date with time", () => {
    expect(formatShortDateTime("2026-12-19", "18:00:00")).toBe("Sa., 19. Dez., 18 Uhr");
  });

  it("counts calendar days, not 24h blocks", () => {
    const now = new Date(2026, 11, 2, 23, 59);
    expect(daysUntil("2026-12-19", now)).toBe(17);
    expect(daysUntil("2026-12-02", now)).toBe(0);
    expect(daysUntil("2026-12-01", now)).toBe(-1);
  });

  it("builds German genitives", () => {
    expect(genitive("Lena")).toBe("Lenas");
    expect(genitive("Jonas")).toBe("Jonas’");
    expect(genitive("Max")).toBe("Max’");
  });

  it("takes the first letter, even for emoji-free unicode names", () => {
    expect(initial(" ülrich")).toBe("Ü");
    expect(initial("")).toBe("?");
  });
});
