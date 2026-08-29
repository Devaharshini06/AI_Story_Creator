import { avatarStyle } from "@/lib/avatars";
import type { SpeciesId } from "@/lib/types";

export function CharacterAvatar({
  name,
  species,
  size = "md",
}: {
  name: string;
  species: SpeciesId;
  size?: "sm" | "md" | "lg";
}) {
  const art = avatarStyle(name, species);
  const box = size === "lg" ? "h-28 w-28 text-5xl" : size === "sm" ? "h-14 w-14 text-2xl" : "h-20 w-20 text-3xl";
  return (
    <div
      className={`grid ${box} place-items-center rounded-full border-4 border-gold/50 shadow-md`}
      style={{ background: art.background }}
      aria-hidden
    >
      <span>{art.emoji}</span>
    </div>
  );
}
