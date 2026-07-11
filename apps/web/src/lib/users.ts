import { prisma } from "@/lib/prisma";

/** A user with their matches (newest first) — for the profile page. */
export function getUser(id: string) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      matches: { orderBy: { createdAt: "desc" } },
    },
  });
}
