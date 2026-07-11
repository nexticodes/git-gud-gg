import { prisma } from "@/lib/prisma";
import { getCharacter, type ApexCharacter } from "@/lib/apex/characters";
import { getWeapon, type ApexWeapon } from "@/lib/apex/weapons";

export type UserStats = {
  numGames: number;
  totalKills: number;
  totalDeaths: number;
  kdr: number;
};

/**
 * A user's aggregate stats, DERIVED from their matches at read time.
 * These are deliberately not stored columns — see CLAUDE.md for why the
 * legacy hand-maintained versions were removed.
 */
export async function getUserStats(userId: string): Promise<UserStats> {
  const agg = await prisma.match.aggregate({
    where: { userId },
    _count: { _all: true },
    _sum: { kills: true, deaths: true },
  });

  const numGames = agg._count._all;
  const totalKills = agg._sum.kills ?? 0;
  const totalDeaths = agg._sum.deaths ?? 0;
  // Avoid divide-by-zero: with no deaths, KDR is just the kill count.
  const kdr =
    totalDeaths === 0 ? totalKills : Number((totalKills / totalDeaths).toFixed(2));

  return { numGames, totalKills, totalDeaths, kdr };
}

/** The character a user has played most, or undefined if they have no matches. */
export async function getFavoriteCharacter(
  userId: string,
): Promise<ApexCharacter | undefined> {
  const grouped = await prisma.match.groupBy({
    by: ["characterName"],
    where: { userId },
    _count: { characterName: true },
    orderBy: { _count: { characterName: "desc" } },
    take: 1,
  });
  return grouped[0] ? getCharacter(grouped[0].characterName) : undefined;
}

/**
 * The weapon a user has run most. `weapons` is an array column, so we tally
 * in the app rather than via groupBy.
 */
export async function getFavoriteWeapon(
  userId: string,
): Promise<ApexWeapon | undefined> {
  const matches = await prisma.match.findMany({
    where: { userId },
    select: { weapons: true },
  });

  const tally = new Map<string, number>();
  for (const m of matches) {
    for (const name of m.weapons) {
      tally.set(name, (tally.get(name) ?? 0) + 1);
    }
  }

  let best: string | undefined;
  let bestCount = 0;
  for (const [name, count] of tally) {
    if (count > bestCount) {
      best = name;
      bestCount = count;
    }
  }
  return best ? getWeapon(best) : undefined;
}
