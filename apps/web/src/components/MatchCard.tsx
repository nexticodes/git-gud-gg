import Link from "next/link";
import { getCharacter } from "@/lib/apex/characters";

type MatchCardProps = {
  match: {
    id: string;
    kills: number;
    deaths: number;
    win: boolean;
    placement: number | null;
    characterName: string;
    user?: { id: string; name: string | null } | null;
  };
};

export function MatchCard({ match }: MatchCardProps) {
  const char = getCharacter(match.characterName);
  const kdr =
    match.deaths === 0 ? match.kills : (match.kills / match.deaths).toFixed(2);

  return (
    <Link
      href={`/matches/${match.id}`}
      className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4 transition hover:border-accent/60 hover:bg-white/10"
    >
      {char && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={char.icon} alt="" className="h-12 w-12 shrink-0" />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold capitalize">
            {char?.name ?? match.characterName}
          </span>
          {match.win && (
            <span className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-white">
              WIN
            </span>
          )}
        </div>
        <div className="text-sm text-foreground/60">
          {match.kills} K / {match.deaths} D · {kdr} KDR
          {match.placement ? ` · #${match.placement}` : ""}
        </div>
        {match.user && (
          <div className="truncate text-xs text-foreground/40">
            by {match.user.name ?? "Unknown"}
          </div>
        )}
      </div>
    </Link>
  );
}
