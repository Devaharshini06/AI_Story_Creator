"use client";

import Image from "next/image";
import { SPECIES, type Species } from "@/lib/species";

type SpeciesGridProps = {
  selected: Species | null;
  onSelect: (species: Species) => void;
};

export function SpeciesGrid({ selected, onSelect }: SpeciesGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {SPECIES.map((species) => {
        const active = selected?.id === species.id;
        return (
          <button
            key={species.id}
            type="button"
            onClick={() => onSelect(species)}
            className={`group relative overflow-hidden rounded-[22px] border text-left transition ${
              active
                ? "border-gold ring-2 ring-gold/40"
                : "border-white/10 hover:-translate-y-0.5 hover:border-white/25"
            }`}
            style={{ boxShadow: active ? `0 18px 40px ${species.glow}` : undefined }}
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={species.image}
                alt={`${species.name} example`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 18vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="font-display text-lg leading-tight text-ivory">{species.name}</p>
                <p className="mt-1 line-clamp-2 text-xs text-mist/80">{species.tagline}</p>
              </div>
              {active ? (
                <span className="absolute right-3 top-3 rounded-full bg-gold px-2 py-1 text-[11px] font-semibold text-night">
                  Chosen
                </span>
              ) : null}
            </div>
          </button>
        );
      })}
    </div>
  );
}
