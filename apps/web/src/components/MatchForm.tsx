"use client";

import { CHARACTERS } from "@/lib/apex/characters";
import { WEAPONS } from "@/lib/apex/weapons";

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  defaultValues?: {
    kills?: number;
    deaths?: number;
    placement?: number | null;
    win?: boolean;
    characterName?: string;
    weapons?: string[];
  };
  submitLabel?: string;
};

const fieldClass =
  "w-full rounded border border-white/15 bg-white/5 px-3 py-2 outline-none focus:border-accent";
const labelClass = "block text-sm font-medium text-foreground/70";

export function MatchForm({
  action,
  defaultValues = {},
  submitLabel = "Save match",
}: Props) {
  const dv = defaultValues;

  return (
    <form action={action} className="flex flex-col gap-5">
      <div>
        <label className={labelClass} htmlFor="characterName">
          Legend
        </label>
        <select
          id="characterName"
          name="characterName"
          required
          defaultValue={dv.characterName ?? ""}
          className={`${fieldClass} capitalize`}
        >
          <option value="" disabled>
            Choose a legend…
          </option>
          {CHARACTERS.map((c) => (
            <option key={c.name} value={c.name} className="capitalize">
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="kills">
            Kills
          </label>
          <input
            id="kills"
            name="kills"
            type="number"
            min={0}
            required
            defaultValue={dv.kills ?? 0}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="deaths">
            Deaths
          </label>
          <input
            id="deaths"
            name="deaths"
            type="number"
            min={0}
            required
            defaultValue={dv.deaths ?? 0}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 items-end gap-4">
        <div>
          <label className={labelClass} htmlFor="placement">
            Placement
          </label>
          <input
            id="placement"
            name="placement"
            type="number"
            min={1}
            max={20}
            placeholder="e.g. 3"
            defaultValue={dv.placement ?? undefined}
            className={fieldClass}
          />
        </div>
        <label className="flex items-center gap-2 py-2">
          <input
            type="checkbox"
            name="win"
            defaultChecked={dv.win ?? false}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span className="text-sm">Won this match (Champion)</span>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="weapon1">
            Weapon 1
          </label>
          <select
            id="weapon1"
            name="weapon1"
            defaultValue={dv.weapons?.[0] ?? ""}
            className={fieldClass}
          >
            <option value="">None</option>
            {WEAPONS.map((w) => (
              <option key={w.name} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="weapon2">
            Weapon 2
          </label>
          <select
            id="weapon2"
            name="weapon2"
            defaultValue={dv.weapons?.[1] ?? ""}
            className={fieldClass}
          >
            <option value="">None</option>
            {WEAPONS.map((w) => (
              <option key={w.name} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="mt-2 rounded-lg bg-accent px-5 py-2.5 font-semibold text-white transition hover:opacity-90"
      >
        {submitLabel}
      </button>
    </form>
  );
}
