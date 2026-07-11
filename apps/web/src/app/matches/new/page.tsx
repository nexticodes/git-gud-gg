import { MatchForm } from "@/components/MatchForm";
import { createMatchAction } from "@/app/actions/matches";

export default function NewMatchPage() {
  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Log a match</h1>
      <MatchForm action={createMatchAction} submitLabel="Save match" />
    </div>
  );
}
