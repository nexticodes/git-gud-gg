"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { noteInputSchema } from "@/lib/validation";
import { addNote } from "@/lib/notes";

// Bound with the match id via .bind(null, matchId) at the call site.
export async function addNoteAction(matchId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) redirect("/");

  const input = noteInputSchema.parse({
    category: formData.get("category"),
    content: formData.get("content"),
    importance: formData.get("importance") || undefined,
  });

  await addNote(matchId, session.user.id, input);
  revalidatePath(`/matches/${matchId}`);
}
