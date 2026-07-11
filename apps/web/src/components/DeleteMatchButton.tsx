"use client";

type Props = {
  action: () => void | Promise<void>;
};

export function DeleteMatchButton({ action }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Delete this match? This cannot be undone.")) {
          e.preventDefault();
        }
      }}
    >
      <button className="rounded border border-accent/50 px-3 py-1.5 text-sm text-accent transition hover:bg-accent hover:text-white">
        Delete
      </button>
    </form>
  );
}
