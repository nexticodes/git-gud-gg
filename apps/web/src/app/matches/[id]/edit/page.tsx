import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { getMatch } from "@/lib/matches";
import { MatchForm } from "@/components/MatchForm";
import { updateMatchAction } from "@/app/actions/matches";

export default async function EditMatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect("/");

  const match = await getMatch(id);
  if (!match) notFound();
  if (match.userId !== session.user.id) redirect(`/matches/${id}`);

  const action = updateMatchAction.bind(null, match.id);

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Edit match</h1>
      <MatchForm
        action={action}
        submitLabel="Update match"
        defaultValues={{
          kills: match.kills,
          deaths: match.deaths,
          placement: match.placement,
          win: match.win,
          characterName: match.characterName,
          weapons: match.weapons,
        }}
      />
    </div>
  );
}
