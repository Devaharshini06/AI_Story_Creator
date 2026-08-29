import { speciesColor, speciesEmoji } from "./catalog";
import type { SpeciesId } from "./types";

export function avatarStyle(name: string, species: SpeciesId) {
  const color = speciesColor(species);
  return {
    background: `radial-gradient(circle at 30% 20%, #fff8, transparent 45%), ${color}`,
    emoji: speciesEmoji(species),
    initial: (name.trim()[0] || "?").toUpperCase(),
  };
}
