"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { CharacterWizard } from "@/components/CharacterWizard";
import { RELATIONSHIP_TYPES, speciesLabel } from "@/lib/catalog";
import {
  deleteCharacter,
  deleteRelationship,
  toggleSelected,
  upsertRelationship,
  useStoryStore,
} from "@/lib/store";
import type { RelationshipType } from "@/lib/types";

export default function CharacterDetailPage() {
  const params = useParams<{ id: string }>();
  const search = useSearchParams();
  const router = useRouter();
  const [editing, setEditing] = useState(search.get("edit") === "1");
  const [otherId, setOtherId] = useState("");
  const [relType, setRelType] = useState<RelationshipType>("best-friends");
  const store = useStoryStore();
  const character = store.characters.find((item) => item.id === params.id) ?? null;
  const others = store.characters.filter((item) => item.id !== params.id);
  const relationships = store.relationships.filter(
    (item) => item.characterA === params.id || item.characterB === params.id,
  );

  if (!character) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="font-bold">That character wandered off.</p>
        <Link href="/characters" className="btn-play mt-4">
          Back to friends
        </Link>
      </main>
    );
  }

  if (editing) return <CharacterWizard existing={character} />;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="story-card p-6">
        <CharacterAvatar name={character.name} species={character.species} size="lg" />
        <h1 className="mt-4 font-display text-5xl">{character.name}</h1>
        <p className="font-extrabold text-grape">
          {speciesLabel(character.species, character.customSpecies)} · Age {character.age}
        </p>
        <p className="mt-3 capitalize">{character.personality.join(" • ")}</p>
        <p className="font-bold">{character.powers.join(" • ")}</p>
        <p className="mt-4">{character.description}</p>
        <ul className="mt-4 space-y-1 font-bold">
          <li>Loves: {character.favorites || "adventures"}</li>
          <li>Dislikes: {character.dislikes || "waiting"}</li>
          <li>Strength: {character.strengths || "a kind heart"}</li>
          <li>Weakness: {character.weaknesses || "still learning"}</li>
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" className="btn-play" onClick={() => toggleSelected(character.id)}>
            Add to Story
          </button>
          <button type="button" className="btn-quiet" onClick={() => setEditing(true)}>
            Edit
          </button>
          <button
            type="button"
            className="btn-quiet"
            onClick={() => {
              deleteCharacter(character.id);
              router.push("/characters");
            }}
          >
            Delete
          </button>
        </div>
      </div>

      <section className="story-card mt-6 p-6">
        <h2 className="font-display text-3xl">Friendships</h2>
        <ul className="mt-3 space-y-2">
          {relationships.map((item) => {
            const otherIdValue = item.characterA === character.id ? item.characterB : item.characterA;
            const other = others.find((friend) => friend.id === otherIdValue);
            const label = RELATIONSHIP_TYPES.find((type) => type.id === item.type)?.label;
            return (
              <li key={item.id} className="flex items-center justify-between gap-3">
                <span className="font-bold">
                  {other?.name ?? "Friend"} · {label}
                </span>
                <button type="button" onClick={() => deleteRelationship(item.id)}>
                  Remove
                </button>
              </li>
            );
          })}
        </ul>
        {others.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <select
              className="field"
              value={otherId}
              onChange={(event) => setOtherId(event.target.value)}
            >
              <option value="">Pick a friend</option>
              {others.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <select
              className="field"
              value={relType}
              onChange={(event) => setRelType(event.target.value as RelationshipType)}
            >
              {RELATIONSHIP_TYPES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="btn-quiet"
              onClick={() => {
                if (!otherId) return;
                upsertRelationship({
                  id: crypto.randomUUID(),
                  characterA: character.id,
                  characterB: otherId,
                  type: relType,
                });
              }}
            >
              Save friendship
            </button>
          </div>
        ) : (
          <p className="mt-3 font-bold">Create another character to add a friendship.</p>
        )}
      </section>
    </main>
  );
}
