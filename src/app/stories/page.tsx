"use client";

import Link from "next/link";
import { GENRES } from "@/lib/catalog";
import { deleteStory, useStoryStore } from "@/lib/store";

export default function StoriesPage() {
  const { stories } = useStoryStore();

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-5xl">My Stories</h1>
        <Link href="/story/new" className="btn-play">
          ✨ New Story
        </Link>
      </div>
      {stories.length === 0 ? (
        <p className="mt-8 font-bold">Your library is waiting for its first adventure.</p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {stories.map((story) => (
            <article key={story.id} className="story-card p-5">
              <h2 className="font-display text-3xl">{story.title}</h2>
              <p className="mt-1 font-extrabold text-grape">
                {GENRES.find((item) => item.id === story.genre)?.label ?? story.genre} · {story.chapters.length} chapters
              </p>
              <p className="mt-2">{story.charactersUsed.join(", ") || "A band of friends"}</p>
              <p className="text-sm font-bold">{new Date(story.createdAt).toLocaleDateString()}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/story/${story.id}`} className="btn-play !py-2">
                  Read
                </Link>
                <Link href={`/story/${story.id}`} className="btn-quiet !py-2">
                  Continue
                </Link>
                <button type="button" className="btn-quiet !py-2" onClick={() => deleteStory(story.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
