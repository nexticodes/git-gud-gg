import { describe, expect, it } from "vitest";
import { WEAPONS, DEFAULT_WEAPON, getWeapon, resolveLoadout } from "./weapons";

describe("weapons reference data", () => {
  it("has unique names and the Mozambique default", () => {
    expect(WEAPONS).toHaveLength(28);
    const names = new Set(WEAPONS.map((w) => w.name));
    expect(names.size).toBe(WEAPONS.length);
    expect(DEFAULT_WEAPON.name).toBe("Mozambique");
  });

  it("keeps icon filenames that differ from display names", () => {
    // These were divergent in the legacy data and must be preserved exactly.
    expect(getWeapon("EVA-8 Auto")?.icon).toBe(
      "/images/weapon-icons/EVA-8 Shotgun.svg",
    );
    expect(getWeapon("R-99 SMG")?.icon).toBe("/images/weapon-icons/R-99.svg");
    expect(getWeapon("C.A.R. SMG")?.icon).toBe(
      "/images/weapon-icons/CAR SMG.svg",
    );
  });

  it("looks up by exact name; unknown/empty is undefined", () => {
    expect(getWeapon("Wingman")?.name).toBe("Wingman");
    expect(getWeapon("wingman")).toBeUndefined(); // exact, case-sensitive
    expect(getWeapon(null)).toBeUndefined();
  });

  it("resolves a loadout, defaulting every empty/unknown slot to Mozambique", () => {
    const loadout = resolveLoadout(["Wingman", "unknown-gun"]);
    expect(loadout.map((w) => w.name)).toEqual(["Wingman", "Mozambique"]);

    // Unlike the legacy helper, BOTH empty slots default (not just the first).
    expect(resolveLoadout([null, undefined]).map((w) => w.name)).toEqual([
      "Mozambique",
      "Mozambique",
    ]);
  });
});
