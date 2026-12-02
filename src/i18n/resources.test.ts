import { resources } from "./resources";

function leaves(value: unknown, path = ""): string[] {
  if (typeof value === "string") return [path];
  return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
    leaves(child, path ? `${path}.${key}` : key),
  );
}

describe("resources", () => {
  it("never uses an em dash in copy", () => {
    const strings = leaves(resources.de.common).map((key) =>
      key
        .split(".")
        .reduce<unknown>((node, part) => (node as Record<string, unknown>)[part], resources.de.common),
    );
    expect(strings.filter((s) => String(s).includes("—"))).toEqual([]);
  });
});
