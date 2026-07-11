import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { listMatches } from "@/lib/matches";
import { MatchCard } from "@/components/MatchCard";

export default async function MatchesPage() {
  const session = await auth();
  if (!session?.user) redirect("/");
  const userId = session.user.id;

  const matches = await listMatches();
  const mine = matches.filter((m) => m.userId === userId);

  return (
    <div className="flex flex-col gap-10">
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your matches</h1>
          <Link
            href="/matches/new"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Log a match
          </Link>
        </div>
        {mine.length === 0 ? (
          <p className="text-foreground/50">No matches yet — log your first one.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {mine.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">All matches</h2>
        {matches.length === 0 ? (
          <p className="text-foreground/50">Nothing here yet.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {matches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
