"use client";

import Link from "next/link";
import { CharacterCard } from "@/components/CharacterCard";
import { DEMO_CHARACTERS } from "@/lib/demo";
import { toggleSelected, upsertCharacter, useSelectedIds, useStoryStore } from "@/lib/store";

export default function CharactersPage() {
  const { characters } = useStoryStore();
  const selected = useSelectedIds();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-5xl">My Characters</h1>
          <p className="mt-2 font-bold">Choose your heroes, then send them on a story.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn-quiet"
            onClick={() => {
              DEMO_CHARACTERS.forEach(upsertCharacter);
            }}
          >
            Meet Luna, Pip & Milo
          </button>
          <Link href="/create" className="btn-play">
            ✨ New Character
          </Link>
        </div>
      </div>

      {selected.length > 0 ? (
        <div className="story-card mt-5 flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="font-display text-2xl">{selected.length} characters selected!</p>
          <Link href="/story/new" className="btn-play">
            Continue
          </Link>
        </div>
      ) : null}

      {characters.length === 0 ? (
        <p className="mt-8 font-bold">No friends yet. Create one, or meet Luna, Pip, and Milo.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              selected={selected.includes(character.id)}
              onToggle={() => toggleSelected(character.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
