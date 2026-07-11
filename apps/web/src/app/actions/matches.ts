"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { matchInputSchema } from "@/lib/validation";
import { createMatch, updateMatch, deleteMatch } from "@/lib/matches";

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) redirect("/");
  return session.user.id;
}

function parseMatchForm(formData: FormData) {
  const weapons = [formData.get("weapon1"), formData.get("weapon2")]
    .map((w) => (typeof w === "string" ? w : ""))
    .filter((w) => w.length > 0);

  return matchInputSchema.parse({
    kills: formData.get("kills"),
    deaths: formData.get("deaths"),
    placement: formData.get("placement") || undefined,
    win: formData.get("win") ?? false,
    characterName: formData.get("characterName"),
    weapons,
  });
}

export async function createMatchAction(formData: FormData) {
  const userId = await requireUserId();
  const match = await createMatch(userId, parseMatchForm(formData));
  revalidatePath("/matches");
  redirect(`/matches/${match.id}`);
}

// Bound with the match id via .bind(null, id) at the call site.
export async function updateMatchAction(id: string, formData: FormData) {
  const userId = await requireUserId();
  await updateMatch(id, userId, parseMatchForm(formData));
  revalidatePath(`/matches/${id}`);
  redirect(`/matches/${id}`);
}

export async function deleteMatchAction(id: string) {
  const userId = await requireUserId();
  await deleteMatch(id, userId);
  revalidatePath("/matches");
  redirect("/matches");
}
