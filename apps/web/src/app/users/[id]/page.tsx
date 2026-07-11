import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getUser } from "@/lib/users";
import {
  getUserStats,
  getFavoriteCharacter,
  getFavoriteWeapon,
} from "@/lib/stats";
import { MatchCard } from "@/components/MatchCard";
import { Stat } from "@/components/Stat";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/");

  const user = await getUser(id);
  if (!user) notFound();

  const [stats, faveChar, faveWeapon] = await Promise.all([
    getUserStats(id),
    getFavoriteCharacter(id),
    getFavoriteWeapon(id),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        {user.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.image}
            alt=""
            className="h-16 w-16 rounded-full border border-white/20"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold">{user.name ?? "Player"}</h1>
          <p className="text-foreground/50">{stats.numGames} games logged</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Games" value={stats.numGames} />
        <Stat label="Kills" value={stats.totalKills} />
        <Stat label="Deaths" value={stats.totalDeaths} />
        <Stat label="KDR" value={stats.kdr} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Favorite
          title="Main legend"
          name={faveChar?.name}
          icon={faveChar?.icon}
          capitalize
        />
        <Favorite
          title="Go-to weapon"
          name={faveWeapon?.name}
          icon={faveWeapon?.icon}
        />
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold">Match history</h2>
        {user.matches.length === 0 ? (
          <p className="text-foreground/50">No matches yet.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {user.matches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Favorite({
  title,
  name,
  icon,
  capitalize,
}: {
  title: string;
  name?: string;
  icon?: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
      {icon && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={icon} alt="" className="h-12 w-12" />
      )}
      <div>
        <div className="text-xs uppercase tracking-wide text-foreground/50">
          {title}
        </div>
        <div className={`font-semibold ${capitalize ? "capitalize" : ""}`}>
          {name ?? "—"}
        </div>
      </div>
    </div>
  );
}
