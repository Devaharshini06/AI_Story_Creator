"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { ClientOnly } from "@/components/ClientOnly";
import { PERSONALITIES, POWERS, SPECIES, speciesLabel } from "@/lib/catalog";
import { upsertCharacter } from "@/lib/store";
import type { Character, PersonalityTrait, SpeciesId } from "@/lib/types";

const STEPS = ["Species", "Personality", "Powers", "Details", "Card"];

function blankCharacter(): Character {
  return {
    id: "",
    name: "",
    species: "dragon",
    age: "10",
    personality: ["curious"],
    powers: ["Flying"],
    favorites: "",
    dislikes: "",
    strengths: "",
    weaknesses: "",
    specialAbilities: "",
    description: "",
    createdAt: "",
    updatedAt: "",
  };
}

export function CharacterWizard({ existing }: { existing?: Character }) {
  return (
    <ClientOnly>
      <CharacterWizardForm existing={existing} />
    </ClientOnly>
  );
}

function CharacterWizardForm({ existing }: { existing?: Character }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Character>(existing ?? blankCharacter());

  const ready = draft.name.trim().length > 1 && draft.personality.length > 0 && draft.powers.length > 0;
  const label = useMemo(
    () => speciesLabel(draft.species, draft.customSpecies),
    [draft.customSpecies, draft.species],
  );

  function toggleTrait(id: PersonalityTrait) {
    setDraft((current) => ({
      ...current,
      personality: current.personality.includes(id)
        ? current.personality.filter((item) => item !== id)
        : [...current.personality, id],
    }));
  }

  function togglePower(power: string) {
    setDraft((current) => ({
      ...current,
      powers: current.powers.includes(power)
        ? current.powers.filter((item) => item !== power)
        : [...current.powers, power],
    }));
  }

  function save() {
    const now = new Date().toISOString();
    upsertCharacter({
      ...draft,
      id: draft.id || crypto.randomUUID(),
      createdAt: draft.createdAt || now,
      updatedAt: now,
    });
    router.push("/characters");
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <p className="font-extrabold text-grape">
        Step {step + 1} of {STEPS.length}: {STEPS[step]}
      </p>
      <div className="mt-3 flex gap-2" aria-hidden>
        {STEPS.map((name, index) => (
          <span
            key={name}
            className={`h-3 flex-1 rounded-full ${index <= step ? "bg-gold" : "bg-white/10"}`}
          />
        ))}
      </div>

      {step === 0 ? (
        <section className="mt-6">
          <h1 className="font-display text-4xl">Who is your new friend?</h1>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SPECIES.map((species) => (
              <button
                key={species.id}
                type="button"
                aria-pressed={draft.species === species.id}
                className="chip"
                onClick={() => setDraft((current) => ({ ...current, species: species.id as SpeciesId }))}
              >
                <span className="text-3xl">{species.emoji}</span>
                <p className="mt-2 font-display text-xl">{species.label}</p>
                <p className="mt-1 text-xs">{species.blurb}</p>
              </button>
            ))}
          </div>
          {draft.species === "custom" ? (
            <input
              className="field mt-4 w-full"
              placeholder="What kind of creature are they?"
              value={draft.customSpecies ?? ""}
              onChange={(event) =>
                setDraft((current) => ({ ...current, customSpecies: event.target.value }))
              }
            />
          ) : null}
        </section>
      ) : null}

      {step === 1 ? (
        <section className="mt-6">
          <h1 className="font-display text-4xl">How do they feel on the inside?</h1>
          <p className="mt-2 font-bold">Tap as many as you like.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PERSONALITIES.map((trait) => (
              <button
                key={trait.id}
                type="button"
                aria-pressed={draft.personality.includes(trait.id)}
                className="chip text-center"
                onClick={() => toggleTrait(trait.id)}
              >
                <span className="text-3xl">{trait.emoji}</span>
                <p className="mt-2 font-display text-xl">{trait.label}</p>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="mt-6">
          <h1 className="font-display text-4xl">What sparkly powers?</h1>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {POWERS.map((power) => (
              <button
                key={power}
                type="button"
                aria-pressed={draft.powers.includes(power)}
                className="chip"
                onClick={() => togglePower(power)}
              >
                <p className="font-display text-xl">{power}</p>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="mt-6 space-y-3">
          <h1 className="font-display text-4xl">Tell us their secrets</h1>
          {[
            ["name", "Name", "Luna"],
            ["age", "Age", "10"],
            ["favorites", "Favorite things", "Moonlight picnics"],
            ["dislikes", "Things they dislike", "Thunderstorms"],
            ["strengths", "Strengths", "Notices tiny clues"],
            ["weaknesses", "Weaknesses", "Gets scared of storms"],
            ["specialAbilities", "Special abilities", "Paints paths of moonlight"],
            ["description", "Description", "A brave moon dragon with silver wings"],
          ].map(([key, label, placeholder]) => (
            <label key={key} className="block font-extrabold">
              {label}
              <input
                className="field mt-1 w-full"
                placeholder={placeholder}
                value={String(draft[key as keyof Character] ?? "")}
                onChange={(event) =>
                  setDraft((current) => ({ ...current, [key]: event.target.value }))
                }
              />
            </label>
          ))}
        </section>
      ) : null}

      {step === 4 ? (
        <section className="mt-6">
          <h1 className="font-display text-4xl">Meet {draft.name || "your friend"}!</h1>
          <div className="story-card mt-5 flex flex-col items-center gap-3 p-6 text-center">
            <CharacterAvatar name={draft.name || "Friend"} species={draft.species} size="lg" />
            <h2 className="font-display text-4xl">{draft.name || "Unnamed Friend"}</h2>
            <p className="font-extrabold text-grape">{label}</p>
            <p className="capitalize">{draft.personality.join(" • ")}</p>
            <p>{draft.powers.join(" • ")}</p>
            <p className="max-w-lg">{draft.description}</p>
          </div>
        </section>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        {step > 0 ? (
          <button type="button" className="btn-quiet" onClick={() => setStep((value) => value - 1)}>
            Back
          </button>
        ) : null}
        {step < 4 ? (
          <button type="button" className="btn-play" onClick={() => setStep((value) => value + 1)}>
            Next
          </button>
        ) : (
          <button type="button" className="btn-play" disabled={!ready} onClick={save}>
            Save Character
          </button>
        )}
      </div>
    </div>
  );
}
