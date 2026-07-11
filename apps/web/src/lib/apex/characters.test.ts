import { describe, expect, it } from "vitest";
import { CHARACTERS, getCharacter } from "./characters";

describe("characters reference data", () => {
  it("has the full roster with unique names and icon paths", () => {
    expect(CHARACTERS).toHaveLength(19);
    const names = new Set(CHARACTERS.map((c) => c.name));
    expect(names.size).toBe(CHARACTERS.length);
    for (const c of CHARACTERS) {
      expect(c.icon).toMatch(/^\/images\/character-icons\/.+\.svg$/);
    }
  });

  it("looks up a character case-insensitively", () => {
    expect(getCharacter("wraith")?.name).toBe("wraith");
    expect(getCharacter("WrAiTh")?.name).toBe("wraith");
  });

  it("returns undefined for unknown or empty input", () => {
    expect(getCharacter("nonexistent")).toBeUndefined();
    expect(getCharacter("")).toBeUndefined();
    expect(getCharacter(null)).toBeUndefined();
    expect(getCharacter(undefined)).toBeUndefined();
  });
});
