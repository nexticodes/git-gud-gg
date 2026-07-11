import { z } from "zod";
import { Category } from "@/generated/prisma/client";
import { CHARACTERS } from "@/lib/apex/characters";
import { WEAPONS } from "@/lib/apex/weapons";

const characterNames = CHARACTERS.map((c) => c.name);
const weaponNames = WEAPONS.map((w) => w.name);

// Input coming off the "new/edit match" form. Numeric fields are coerced
// because HTML form values arrive as strings.
export const matchInputSchema = z.object({
  kills: z.coerce.number().int().min(0),
  deaths: z.coerce.number().int().min(0),
  placement: z.coerce.number().int().min(1).max(20).optional(),
  win: z.coerce.boolean().default(false),
  characterName: z
    .string()
    .refine((v) => characterNames.includes(v), { message: "Unknown character" }),
  weapons: z
    .array(z.string().refine((v) => weaponNames.includes(v), { message: "Unknown weapon" }))
    .max(2)
    .default([]),
});
export type MatchInput = z.infer<typeof matchInputSchema>;

// Input for adding a note to a match.
export const noteInputSchema = z.object({
  category: z.enum(Category),
  content: z.string().trim().min(1, "Note content is required"),
  importance: z.coerce.number().int().min(1).max(5).optional(),
});
export type NoteInput = z.infer<typeof noteInputSchema>;
