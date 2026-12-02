import { avatarColor } from "./avatar";

describe("avatarColor", () => {
  it("is stable for an id and comes from the palette", () => {
    const id = "413ca441-e306-47f0-be38-663b644bf588";
    expect(avatarColor(id)).toBe(avatarColor(id));
    expect(avatarColor(id)).toMatch(/^#[0-9A-F]{6}$/);
  });
});
