"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { saveStory, useStoryStore } from "@/lib/store";
import { toStoryPayload } from "@/lib/story-payload";
import type { GeneratedStory, Story } from "@/lib/types";

export default function StoryReaderPage() {
  const params = useParams<{ id: string }>();
  return <Reader key={params.id} id={params.id} />;
}

function Reader({ id }: { id: string }) {
  const store = useStoryStore();
  const [chapterIndex, setChapterIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const story = store.stories.find((item) => item.id === id) ?? null;
  const chapter = story?.chapters[Math.min(chapterIndex, (story.chapters.length || 1) - 1)];
  const progress = story?.chapters.length
    ? Math.round(((Math.min(chapterIndex, story.chapters.length - 1) + 1) / story.chapters.length) * 100)
    : 0;

  async function continueAdventure() {
    if (!story) return;
    setBusy(true);
    setError(null);
    const characters = store.characters.filter((item) => story.characterIds.includes(item.id));
    const payload = toStoryPayload(characters, store.relationships, {
      genre: story.customGenre || story.genre,
      length: story.length,
      mood: story.mood,
      setting: story.setting,
      ageGroup: story.ageGroup,
      plotHint: story.plotHint,
      challenge: story.challenge,
    });
    try {
      const response = await fetch("/api/story/continue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          previous: { title: story.title, chapters: story.chapters },
        }),
      });
      const data = (await response.json()) as GeneratedStory & { error?: string };
      if (!response.ok || !data.chapters) throw new Error(data.error || "The next chapter got stuck.");
      const next: Story = {
        ...story,
        chapters: data.chapters,
        summary: data.summary || story.summary,
        lesson: data.lesson || story.lesson,
        updatedAt: new Date().toISOString(),
      };
      saveStory(next);
      setChapterIndex(next.chapters.length - 1);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The next chapter got stuck.");
    } finally {
      setBusy(false);
    }
  }

  if (!story || !chapter) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="font-bold">That story is hiding. Check My Stories.</p>
        <Link href="/stories" className="btn-play mt-4">
          My Stories
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <p className="font-extrabold text-grape">
        {story.setting} · {story.mood}
      </p>
      <h1 className="mt-2 font-display text-5xl">{story.title}</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {story.charactersUsed.map((name) => (
          <span key={name} className="rounded-full border border-gold/40 bg-black/40 px-3 py-1 font-extrabold">
            {name}
          </span>
        ))}
      </div>
      <div className="mt-5 h-3 overflow-hidden rounded-full bg-black/50" aria-label="Reading progress">
        <div className="h-full rounded-full bg-gold" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-2 text-sm font-bold">
        Chapter {Math.min(chapterIndex, story.chapters.length - 1) + 1} of {story.chapters.length}
      </p>

      <article className="story-card mt-5 p-6 sm:p-8">
        <p className="font-extrabold text-grape">
          Chapter {Math.min(chapterIndex, story.chapters.length - 1) + 1}
        </p>
        <h2 className="mt-1 font-display text-4xl">{chapter.title}</h2>
        {chapter.content.split("\n").filter(Boolean).map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 text-xl leading-8">
            {paragraph}
          </p>
        ))}
      </article>

      {story.lesson && chapterIndex >= story.chapters.length - 1 ? (
        <p className="mt-4 font-bold">🌱 {story.lesson}</p>
      ) : null}
      {error ? <p className="mt-4 font-extrabold text-berry">{error}</p> : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          className="btn-quiet"
          disabled={chapterIndex === 0}
          onClick={() => setChapterIndex((value) => Math.max(0, value - 1))}
        >
          Previous
        </button>
        <button
          type="button"
          className="btn-quiet"
          disabled={chapterIndex >= story.chapters.length - 1}
          onClick={() => setChapterIndex((value) => Math.min(story.chapters.length - 1, value + 1))}
        >
          Next
        </button>
        <button type="button" className="btn-play" disabled={busy} onClick={() => void continueAdventure()}>
          {busy ? "Writing..." : "Continue the Adventure →"}
        </button>
        <button type="button" className="btn-quiet" disabled={busy} onClick={() => void continueAdventure()}>
          Create another chapter
        </button>
        <button type="button" className="btn-quiet" onClick={() => setChapterIndex(0)}>
          Read again
        </button>
      </div>
    </main>
  );
}
