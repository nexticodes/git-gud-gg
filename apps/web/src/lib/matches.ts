import { prisma } from "@/lib/prisma";
import type { MatchInput } from "@/lib/validation";

/** All matches, newest first, with their owner — for the match index. */
export function listMatches() {
  return prisma.match.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });
}

/** A single match with owner and notes (each note with its author). */
export function getMatch(id: string) {
  return prisma.match.findUnique({
    where: { id },
    include: {
      user: true,
      notes: {
        include: { postedBy: true },
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

// Persisted fields derived from validated form input. A win always implies
// placement 1 (legacy rule).
function toData(input: MatchInput) {
  return {
    kills: input.kills,
    deaths: input.deaths,
    win: input.win,
    characterName: input.characterName,
    weapons: input.weapons,
    placement: input.win ? 1 : (input.placement ?? null),
  };
}

export function createMatch(userId: string, input: MatchInput) {
  return prisma.match.create({ data: { ...toData(input), userId } });
}

/**
 * Update a match, enforcing ownership: the userId is part of the WHERE, so a
 * non-owner matches zero rows and gets an error (fixes the legacy gap where
 * any logged-in user could edit anyone's match by id).
 */
export async function updateMatch(id: string, userId: string, input: MatchInput) {
  const { count } = await prisma.match.updateMany({
    where: { id, userId },
    data: toData(input),
  });
  if (count === 0) throw new Error("Match not found or not owned by you");
  return getMatch(id);
}

/** Delete a match (owner only). Its notes cascade-delete via the schema. */
export async function deleteMatch(id: string, userId: string) {
  const { count } = await prisma.match.deleteMany({ where: { id, userId } });
  if (count === 0) throw new Error("Match not found or not owned by you");
}
