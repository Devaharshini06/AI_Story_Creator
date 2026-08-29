import Link from "next/link";

const FEATURES = [
  { label: "Create characters", emoji: "🎨" },
  { label: "Choose friends", emoji: "🤝" },
  { label: "Build adventures", emoji: "🗺️" },
  { label: "Generate stories", emoji: "✨" },
  { label: "Continue forever", emoji: "📚" },
  { label: "Kid-safe tales", emoji: "🌈" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-5.5rem)] max-w-5xl flex-col items-center justify-center px-4 py-12 text-center">
      <p className="font-extrabold tracking-[0.35em] text-gold">A PLAYGROUND FOR BIG IMAGINATIONS</p>
      <h1 className="storyverse-mark font-display mt-4">StoryVerse</h1>
      <p className="mt-5 max-w-xl text-lg font-bold text-ink/85">
        Invent friends. Send them on adventures. Keep the story going for as long as you like.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/create" className="btn-play">
          ✨ Create a Character
        </Link>
        <Link href="/story/new" className="btn-quiet">
          📖 Start a Story
        </Link>
      </div>
      <ul className="mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
        {FEATURES.map((item) => (
          <li
            key={item.label}
            className="rounded-full border border-gold/35 bg-black/40 px-4 py-2 text-sm font-extrabold text-ink"
          >
            {item.emoji} {item.label}
          </li>
        ))}
      </ul>
    </main>
  );
}
