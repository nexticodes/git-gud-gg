import { prisma } from "@/lib/prisma";
import type { NoteInput } from "@/lib/validation";

/**
 * Add a note to a match. Notes are collaborative — any logged-in user may
 * note any match (legacy behavior); `postedById` records the author.
 */
export async function addNote(matchId: string, userId: string, input: NoteInput) {
  const match = await prisma.match.findUnique({
    where: { id: matchId },
    select: { id: true },
  });
  if (!match) throw new Error("Match not found");

  return prisma.note.create({
    data: {
      category: input.category,
      content: input.content,
      importance: input.importance ?? null,
      matchId,
      postedById: userId,
    },
  });
}
