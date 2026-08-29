import Link from "next/link";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { speciesLabel } from "@/lib/catalog";
import type { Character } from "@/lib/types";

export function CharacterCard({
  character,
  selected,
  onToggle,
}: {
  character: Character;
  selected?: boolean;
  onToggle?: () => void;
}) {
  return (
    <article className="story-card flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <CharacterAvatar name={character.name} species={character.species} />
        <div>
          <h3 className="font-display text-2xl">{character.name}</h3>
          <p className="text-sm font-bold text-grape">
            {speciesLabel(character.species, character.customSpecies)}
          </p>
        </div>
      </div>
      <p className="text-sm capitalize">{character.personality.join(" • ") || "A brand-new friend"}</p>
      <p className="text-sm font-bold">{character.powers[0] || "A secret spark"}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {onToggle ? (
          <button
            type="button"
            onClick={onToggle}
            className={`rounded-full px-3 py-2 text-sm font-extrabold ${
              selected ? "bg-gold text-black" : "border border-gold/40 bg-black/40"
            }`}
          >
            {selected ? "Added ✓" : "Add to Story"}
          </button>
        ) : null}
        <Link href={`/characters/${character.id}`} className="rounded-full border border-gold/40 bg-black/40 px-3 py-2 text-sm font-extrabold">
          View
        </Link>
        <Link href={`/characters/${character.id}?edit=1`} className="rounded-full border border-gold/40 bg-black/40 px-3 py-2 text-sm font-extrabold">
          Edit
        </Link>
      </div>
    </article>
  );
}
