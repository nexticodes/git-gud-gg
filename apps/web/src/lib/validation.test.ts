import { describe, expect, it } from "vitest";
import { matchInputSchema, noteInputSchema } from "./validation";

describe("matchInputSchema", () => {
  it("coerces string form values and accepts a valid match", () => {
    const parsed = matchInputSchema.parse({
      kills: "5",
      deaths: "2",
      placement: "3",
      win: "on",
      characterName: "wraith",
      weapons: ["Wingman", "R-99 SMG"],
    });
    expect(parsed.kills).toBe(5);
    expect(parsed.deaths).toBe(2);
    expect(parsed.placement).toBe(3);
    expect(parsed.win).toBe(true);
    expect(parsed.weapons).toEqual(["Wingman", "R-99 SMG"]);
  });

  it("defaults win to false and weapons to empty", () => {
    const parsed = matchInputSchema.parse({
      kills: 0,
      deaths: 0,
      characterName: "octane",
    });
    expect(parsed.win).toBe(false);
    expect(parsed.weapons).toEqual([]);
  });

  it("rejects unknown characters and weapons", () => {
    expect(() =>
      matchInputSchema.parse({ kills: 1, deaths: 1, characterName: "batman" }),
    ).toThrow();
    expect(() =>
      matchInputSchema.parse({
        kills: 1,
        deaths: 1,
        characterName: "wraith",
        weapons: ["Nerf Blaster"],
      }),
    ).toThrow();
  });

  it("rejects negative kills/deaths", () => {
    expect(() =>
      matchInputSchema.parse({ kills: -1, deaths: 0, characterName: "loba" }),
    ).toThrow();
  });
});

describe("noteInputSchema", () => {
  it("accepts a valid note", () => {
    const parsed = noteInputSchema.parse({
      category: "Mechanics",
      content: "  Warm up aim before ranked  ",
      importance: "4",
    });
    expect(parsed.category).toBe("Mechanics");
    expect(parsed.content).toBe("Warm up aim before ranked"); // trimmed
    expect(parsed.importance).toBe(4);
  });

  it("rejects an invalid category and empty content", () => {
    expect(() =>
      noteInputSchema.parse({ category: "Vibes", content: "x" }),
    ).toThrow();
    expect(() =>
      noteInputSchema.parse({ category: "Positioning", content: "   " }),
    ).toThrow();
  });
});
