// Apex Legends character reference data (ported from the legacy getCharInfo.js).
// `icon` is a path under /public. Names are canonical lowercase keys.

export type ApexCharacter = {
  name: string;
  icon: string;
};

export const CHARACTERS: readonly ApexCharacter[] = [
  { name: "ashe", icon: "/images/character-icons/ashe.svg" },
  { name: "bangalore", icon: "/images/character-icons/bangalore.svg" },
  { name: "bloodhound", icon: "/images/character-icons/bloodhound.svg" },
  { name: "caustic", icon: "/images/character-icons/caustic.svg" },
  { name: "crypto", icon: "/images/character-icons/crypto.svg" },
  { name: "fuse", icon: "/images/character-icons/fuse.svg" },
  { name: "gibraltar", icon: "/images/character-icons/gibraltar.svg" },
  { name: "horizon", icon: "/images/character-icons/horizon.svg" },
  { name: "lifeline", icon: "/images/character-icons/lifeline.svg" },
  { name: "loba", icon: "/images/character-icons/loba.svg" },
  { name: "mirage", icon: "/images/character-icons/mirage.svg" },
  { name: "octane", icon: "/images/character-icons/octane.svg" },
  { name: "pathfinder", icon: "/images/character-icons/pathfinder.svg" },
  { name: "rampart", icon: "/images/character-icons/rampart.svg" },
  { name: "revenant", icon: "/images/character-icons/revenant.svg" },
  { name: "seer", icon: "/images/character-icons/seer.svg" },
  { name: "valkyrie", icon: "/images/character-icons/valkyrie.svg" },
  { name: "wattson", icon: "/images/character-icons/wattson.svg" },
  { name: "wraith", icon: "/images/character-icons/wraith.svg" },
];

const BY_NAME = new Map(CHARACTERS.map((c) => [c.name, c]));

/** Look up a character by name (case-insensitive). Returns undefined if unknown. */
export function getCharacter(name: string | null | undefined): ApexCharacter | undefined {
  if (!name) return undefined;
  return BY_NAME.get(name.toLowerCase());
}
