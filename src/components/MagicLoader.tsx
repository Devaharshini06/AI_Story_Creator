"use client";

import type { Species } from "@/lib/species";

const BEATS = [
  "Reading your features",
  "Keeping your likeness",
  "Weaving species traits",
  "Painting cinematic light",
  "Opening the other world",
];

type MagicLoaderProps = {
  species: Species;
  photoUrl: string;
};

export function MagicLoader({ species, photoUrl }: MagicLoaderProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-5 sm:p-8">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-sm">
          <div
            className="absolute -inset-6 rounded-full blur-3xl"
            style={{ background: species.glow }}
          />
          <div className="relative overflow-hidden rounded-[28px] border border-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt="Transforming your photo"
              className="aspect-[3/4] w-full object-cover animate-morph"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_40%,rgba(232,196,122,0.28)_50%,transparent_60%)] animate-sheen" />
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Becoming {species.name}</p>
          <h3 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">The change is underway</h3>
          <p className="mt-4 max-w-md text-mist/80">
            The studio is turning you into {species.name.toLowerCase()} while holding onto the face people already know.
          </p>
          <ul className="mt-8 space-y-3">
            {BEATS.map((beat, index) => (
              <li
                key={beat}
                className="flex items-center gap-3 text-sm text-ivory/90"
                style={{ animationDelay: `${index * 0.7}s` }}
              >
                <span className="h-2 w-2 rounded-full bg-gold animate-pulse" />
                {beat}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
