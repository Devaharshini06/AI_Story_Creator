"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { ClientOnly } from "@/components/ClientOnly";
import {
  AGES,
  CHALLENGES,
  GENRES,
  LENGTHS,
  MOODS,
  SETTINGS,
  speciesEmoji,
} from "@/lib/catalog";
import { saveStory, setSelectedIds, toggleSelected, useSelectedIds, useStoryStore } from "@/lib/store";
import { toStoryPayload } from "@/lib/story-payload";
import type {
  AgeGroup,
  GeneratedStory,
  StoryGenre,
  StoryLength,
  StoryMood,
} from "@/lib/types";

export function StoryCreator() {
  return (
    <ClientOnly>
      <StoryCreatorForm />
    </ClientOnly>
  );
}

function StoryCreatorForm() {
  const router = useRouter();
  const store = useStoryStore();
  const selected = useSelectedIds();
  const roster = store.characters;
  const picked = roster.filter((item) => selected.includes(item.id));
  const heroes = picked.length ? picked : roster;
  const [genre, setGenre] = useState<StoryGenre>("bedtime");
  const [customGenre, setCustomGenre] = useState("");
  const [length, setLength] = useState<StoryLength>("medium");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("8-10");
  const [mood, setMood] = useState<StoryMood>("magical");
  const [setting, setSetting] = useState("Enchanted Forest");
  const [customSetting, setCustomSetting] = useState("");
  const [plotHint, setPlotHint] = useState("");
  const [challenge, setChallenge] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [surprise, setSurprise] = useState<string | null>(null);

  const settingValue = setting === "Custom" ? customSetting : setting;
  const canWrite = heroes.length > 0 && settingValue.trim().length > 1;

  async function createStory() {
    setBusy(true);
    setError(null);
    const payload = toStoryPayload(heroes, store.relationships, {
      genre: genre === "custom" ? customGenre || "custom" : genre,
      length,
      mood,
      setting: settingValue,
      ageGroup,
      plotHint,
      challenge,
    });
    try {
      const response = await fetch("/api/story/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as GeneratedStory & { error?: string };
      if (!response.ok || !data.chapters) throw new Error(data.error || "The story sparkles fizzled.");
      const story = {
        id: crypto.randomUUID(),
        title: data.title,
        summary: data.summary,
        genre,
        customGenre,
        setting: settingValue,
        mood,
        length,
        ageGroup,
        plotHint,
        challenge,
        characterIds: heroes.map((item) => item.id),
        charactersUsed: data.characters_used,
        lesson: data.lesson,
        chapters: data.chapters,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      saveStory(story);
      router.push(`/story/${story.id}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The story sparkles fizzled.");
    } finally {
      setBusy(false);
    }
  }

  function surpriseMe() {
    const pool = roster.length ? roster : heroes;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(3, Math.max(1, pool.length)));
    const nextGenre = GENRES[Math.floor(Math.random() * (GENRES.length - 1))];
    const nextMood = MOODS[Math.floor(Math.random() * MOODS.length)];
    const nextSetting = SETTINGS[Math.floor(Math.random() * SETTINGS.length)];
    const idea = [
      "Something strange is hiding beneath the old tree...",
      "A tiny door appeared behind the bookshelf.",
      "The stars sent a postcard with a riddle.",
      "Someone swapped all the snacks with glitter.",
    ][Math.floor(Math.random() * 4)];
    setSelectedIds(shuffled.map((item) => item.id));
    setGenre(nextGenre.id);
    setMood(nextMood.id);
    setSetting(nextSetting);
    setPlotHint(idea);
    setSurprise(
      `Tonight's adventure... ${shuffled.map((item) => `${speciesEmoji(item.species)} ${item.name}`).join(" · ")} · ${nextSetting} · ${nextGenre.label} · ${nextMood.label}`,
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-display text-5xl">Build an adventure</h1>
      <p className="mt-2 font-bold">Pick the vibe. Your characters keep their personalities.</p>

      <section className="mt-6">
        <h2 className="font-display text-3xl">Choose your heroes</h2>
        {roster.length ? (
          <p className="mt-2 text-sm font-bold text-gold/80">
            Tap anyone you want on this adventure. New friends show up here as soon as you save them.
          </p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-3">
          {roster.map((character) => {
            const on = selected.includes(character.id) || selected.length === 0;
            return (
              <button
                key={character.id}
                type="button"
                aria-pressed={on}
                className="chip flex items-center gap-2 px-3 py-2"
                onClick={() => toggleSelected(character.id)}
              >
                <CharacterAvatar name={character.name} species={character.species} size="sm" />
                <span className="font-display text-xl">{character.name}</span>
              </button>
            );
          })}
        </div>
        {roster.length === 0 ? (
          <p className="mt-3 font-bold">
            Create a character first, then come back.{" "}
            <Link href="/create" className="text-gold underline">
              Create one now
            </Link>
          </p>
        ) : null}
      </section>

      <section className="mt-6">
        <h2 className="font-display text-3xl">Story type</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {GENRES.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={genre === item.id}
              className="chip"
              onClick={() => setGenre(item.id)}
            >
              {item.emoji} {item.label}
            </button>
          ))}
        </div>
        {genre === "custom" ? (
          <input
            className="field mt-3 w-full"
            value={customGenre}
            onChange={(event) => setCustomGenre(event.target.value)}
            placeholder="Your story type"
          />
        ) : null}
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        <Picker label="Length" options={LENGTHS.map((item) => [item.id, item.label])} value={length} onChange={(value) => setLength(value as StoryLength)} />
        <Picker label="Age level" options={AGES.map((item) => [item.id, item.label])} value={ageGroup} onChange={(value) => setAgeGroup(value as AgeGroup)} />
        <Picker label="Mood" options={MOODS.map((item) => [item.id, `${item.emoji} ${item.label}`])} value={mood} onChange={(value) => setMood(value as StoryMood)} />
      </section>

      <section className="mt-6">
        <h2 className="font-display text-3xl">Setting</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[...SETTINGS, "Custom"].map((item) => (
            <button key={item} type="button" aria-pressed={setting === item} className="chip" onClick={() => setSetting(item)}>
              {item}
            </button>
          ))}
        </div>
        {setting === "Custom" ? (
          <input
            className="field mt-3 w-full"
            value={customSetting}
            onChange={(event) => setCustomSetting(event.target.value)}
            placeholder="Where does it happen?"
          />
        ) : null}
      </section>

      <label className="mt-6 block font-extrabold">
        What should happen? (optional)
        <textarea
          className="field mt-2 min-h-28 w-full"
          value={plotHint}
          onChange={(event) => setPlotHint(event.target.value)}
          placeholder="Luna accidentally loses her moon crystal and her friends help her find it."
        />
      </label>

      <section className="mt-6">
        <h2 className="font-display text-3xl">Story challenges</h2>
        <div className="mt-3 grid gap-3">
          {CHALLENGES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={challenge === item}
              className="chip"
              onClick={() => setChallenge(challenge === item ? "" : item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {surprise ? <p className="story-card mt-5 p-4 font-bold">{surprise}</p> : null}
      {error ? <p className="mt-4 font-extrabold text-berry">{error}</p> : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn-play" disabled={!canWrite || busy} onClick={() => void createStory()}>
          {busy ? "Writing..." : "✨ Create My Story"}
        </button>
        <button type="button" className="btn-quiet" onClick={surpriseMe}>
          🎲 Surprise Me!
        </button>
      </div>
    </main>
  );
}

function Picker({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<[string, string]>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="font-extrabold">
      {label}
      <select className="field mt-2 w-full" value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
