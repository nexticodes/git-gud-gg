// Apex Legends weapon reference data (ported from the legacy getWeaponsInfo.js).
// `icon` is a path under /public. Several icon filenames intentionally differ
// from the display name (e.g. "EVA-8 Auto" -> "EVA-8 Shotgun.svg"), so paths
// are explicit rather than derived.

export type ApexWeapon = {
  name: string;
  icon: string;
};

export const WEAPONS: readonly ApexWeapon[] = [
  { name: "30-30 Repeater", icon: "/images/weapon-icons/30-30 Repeater.svg" },
  { name: "Alternator SMG", icon: "/images/weapon-icons/Alternator SMG.svg" },
  { name: "Bocek Compound Bow", icon: "/images/weapon-icons/Bocek Compound Bow.svg" },
  { name: "C.A.R. SMG", icon: "/images/weapon-icons/CAR SMG.svg" },
  { name: "Charge Rifle", icon: "/images/weapon-icons/Charge Rifle.svg" },
  { name: "Devotion", icon: "/images/weapon-icons/Devotion.svg" },
  { name: "EVA-8 Auto", icon: "/images/weapon-icons/EVA-8 Shotgun.svg" },
  { name: "G7 Scout", icon: "/images/weapon-icons/G7 Scout.svg" },
  { name: "HAVOC Rifle", icon: "/images/weapon-icons/HAVOC Rifle.svg" },
  { name: "Hemlok Burst AR", icon: "/images/weapon-icons/Hemlok Burst AR.svg" },
  { name: "Kraber .50-Cal Sniper", icon: "/images/weapon-icons/Kraber 50 Cal Sniper.svg" },
  { name: "L-Star", icon: "/images/weapon-icons/L-Star.svg" },
  { name: "Longbow DMR", icon: "/images/weapon-icons/Longbow DMR.svg" },
  { name: "Mastiff Shotgun", icon: "/images/weapon-icons/Mastiff Shotgun.svg" },
  { name: "Mozambique", icon: "/images/weapon-icons/Mozambique.svg" },
  { name: "P2020", icon: "/images/weapon-icons/P2020.svg" },
  { name: "Peacekeeper", icon: "/images/weapon-icons/Peacekeeper.svg" },
  { name: "Prowler Burst PDW", icon: "/images/weapon-icons/Prowler Burst PDW.svg" },
  { name: "R-99 SMG", icon: "/images/weapon-icons/R-99.svg" },
  { name: "R-301 Carbine", icon: "/images/weapon-icons/R-301.svg" },
  { name: "Rampage", icon: "/images/weapon-icons/Rampage.svg" },
  { name: "RE-45", icon: "/images/weapon-icons/RE-45.svg" },
  { name: "Sentinel", icon: "/images/weapon-icons/Sentinel.svg" },
  { name: "Spitfire", icon: "/images/weapon-icons/Spitfire.svg" },
  { name: "Triple Take", icon: "/images/weapon-icons/Triple Take.svg" },
  { name: "VK-47 Flatline", icon: "/images/weapon-icons/VK-47 Flatline.svg" },
  { name: "Volt SMG", icon: "/images/weapon-icons/Volt SMG.svg" },
  { name: "Wingman", icon: "/images/weapon-icons/Wingman.svg" },
];

const BY_NAME = new Map(WEAPONS.map((w) => [w.name, w]));

/** Fallback weapon for empty/unknown loadout slots (matches legacy behavior). */
export const DEFAULT_WEAPON: ApexWeapon = BY_NAME.get("Mozambique")!;

/** Look up a weapon by exact display name. Returns undefined if unknown. */
export function getWeapon(name: string | null | undefined): ApexWeapon | undefined {
  if (!name) return undefined;
  return BY_NAME.get(name);
}

/**
 * Resolve a stored loadout (array of weapon names) to displayable weapons.
 * Unlike the legacy helper (which only defaulted the first empty slot), every
 * empty or unknown slot falls back to the Mozambique.
 */
export function resolveLoadout(names: readonly (string | null | undefined)[]): ApexWeapon[] {
  return names.map((n) => getWeapon(n) ?? DEFAULT_WEAPON);
}
