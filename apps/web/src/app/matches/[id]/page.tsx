import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getMatch } from "@/lib/matches";
import { getCharacter } from "@/lib/apex/characters";
import { resolveLoadout } from "@/lib/apex/weapons";
import { addNoteAction } from "@/app/actions/notes";
import { deleteMatchAction } from "@/app/actions/matches";
import { DeleteMatchButton } from "@/components/DeleteMatchButton";
import { Stat } from "@/components/Stat";
import { Category } from "@/generated/prisma/client";

export default async function MatchDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/");

  const match = await getMatch(id);
  if (!match) notFound();

  const isOwner = match.userId === session.user.id;
  const char = getCharacter(match.characterName);
  const loadout = resolveLoadout(match.weapons);
  const kdr =
    match.deaths === 0 ? match.kills : (match.kills / match.deaths).toFixed(2);
  const addNote = addNoteAction.bind(null, match.id);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {char && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={char.icon} alt="" className="h-16 w-16" />
          )}
          <div>
            <h1 className="text-2xl font-bold capitalize">
              {char?.name ?? match.characterName}
              {match.win && (
                <span className="ml-2 rounded bg-accent px-2 py-0.5 align-middle text-xs font-bold text-white">
                  WIN
                </span>
              )}
            </h1>
            <p className="text-foreground/60">
              Played by{" "}
              <Link
                href={`/users/${match.userId}`}
                className="hover:text-accent"
              >
                {match.user.name ?? "Unknown"}
              </Link>
            </p>
          </div>
        </div>
        {isOwner && (
          <div className="flex gap-2">
            <Link
              href={`/matches/${match.id}/edit`}
              className="rounded border border-white/20 px-3 py-1.5 text-sm transition hover:bg-white/10"
            >
              Edit
            </Link>
            <DeleteMatchButton action={deleteMatchAction.bind(null, match.id)} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Kills" value={match.kills} />
        <Stat label="Deaths" value={match.deaths} />
        <Stat label="KDR" value={kdr} />
        <Stat label="Placement" value={match.placement ? `#${match.placement}` : "—"} />
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Loadout</h2>
        {loadout.length === 0 ? (
          <p className="text-foreground/50">No weapons recorded.</p>
        ) : (
          <div className="flex flex-wrap gap-6">
            {loadout.map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.icon} alt="" className="h-8 w-8" />
                <span className="text-sm text-foreground/70">{w.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Notes</h2>
        <div className="flex flex-col gap-3">
          {match.notes.length === 0 && (
            <p className="text-foreground/50">No notes yet.</p>
          )}
          {match.notes.map((note) => (
            <div
              key={note.id}
              className="rounded-lg border border-white/10 bg-white/5 p-3"
            >
              <div className="mb-1 flex items-center gap-2 text-xs text-foreground/50">
                <span className="rounded bg-white/10 px-2 py-0.5">
                  {note.category}
                </span>
                {note.importance && <span>importance {note.importance}/5</span>}
                <span>· {note.postedBy.name ?? "Unknown"}</span>
              </div>
              <p className="text-sm">{note.content}</p>
            </div>
          ))}
        </div>

        <form
          action={addNote}
          className="mt-5 flex flex-col gap-3 rounded-lg border border-white/10 p-4"
        >
          <h3 className="font-medium">Add a note</h3>
          <div className="grid grid-cols-2 gap-3">
            <select
              name="category"
              required
              defaultValue=""
              className="rounded border border-white/15 bg-white/5 px-3 py-2 outline-none focus:border-accent"
            >
              <option value="" disabled>
                Category…
              </option>
              {Object.values(Category).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input
              name="importance"
              type="number"
              min={1}
              max={5}
              placeholder="Importance 1–5"
              className="rounded border border-white/15 bg-white/5 px-3 py-2 outline-none focus:border-accent"
            />
          </div>
          <textarea
            name="content"
            required
            rows={3}
            placeholder="What could improve?"
            className="rounded border border-white/15 bg-white/5 px-3 py-2 outline-none focus:border-accent"
          />
          <button className="self-start rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
            Add note
          </button>
        </form>
      </section>
    </div>
  );
}
