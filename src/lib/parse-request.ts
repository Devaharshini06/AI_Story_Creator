import { clip, looksUnsafe, arrayOfStrings } from "@/lib/safety";
import type { AgeGroup, StoryLength, StoryMood, StoryRequest } from "@/lib/types";

const LENGTHS: StoryLength[] = ["short", "medium", "long"];
const AGES: AgeGroup[] = ["5-7", "8-10", "10-12"];
const MOODS: StoryMood[] = ["funny", "magical", "exciting", "calm", "mysterious", "heartwarming"];

export function parseStoryRequest(input: unknown): StoryRequest | null {
  if (!input || typeof input !== "object") return null;
  const body = input as Record<string, unknown>;
  const charactersIn = Array.isArray(body.characters) ? body.characters : [];
  if (charactersIn.length === 0 || charactersIn.length > 6) return null;

  const characters = charactersIn.map((raw) => {
    const character = (raw ?? {}) as Record<string, unknown>;
    return {
      name: clip(character.name, 40) || "Friend",
      species: clip(character.species, 40) || "Adventurer",
      age: clip(character.age, 20) || "kid",
      personality: arrayOfStrings(character.personality, 8, 24),
      powers: arrayOfStrings(character.powers, 8, 40),
      favorites: clip(character.favorites, 160),
      dislikes: clip(character.dislikes, 160),
      strengths: clip(character.strengths, 160),
      weaknesses: clip(character.weaknesses, 160),
      specialAbilities: clip(character.specialAbilities, 160),
      description: clip(character.description, 400),
    };
  });

  const settings = (body.storySettings ?? {}) as Record<string, unknown>;
  const plotHint = clip(settings.plotHint, 280);
  const challenge = clip(settings.challenge, 180);
  if (looksUnsafe(plotHint) || looksUnsafe(challenge) || characters.some((c) => looksUnsafe(c.description))) {
    return null;
  }

  return {
    characters,
    relationships: Array.isArray(body.relationships)
      ? body.relationships.slice(0, 12).map((raw) => {
          const rel = (raw ?? {}) as Record<string, unknown>;
          return {
            a: clip(rel.a, 40),
            b: clip(rel.b, 40),
            type: clip(rel.type, 40),
          };
        })
      : [],
    storySettings: {
      genre: clip(settings.genre, 40) || "fantasy",
      length: LENGTHS.includes(settings.length as StoryLength) ? (settings.length as StoryLength) : "medium",
      mood: MOODS.includes(settings.mood as StoryMood) ? (settings.mood as StoryMood) : "magical",
      setting: clip(settings.setting, 60) || "Enchanted Forest",
      ageGroup: AGES.includes(settings.ageGroup as AgeGroup) ? (settings.ageGroup as AgeGroup) : "8-10",
      plotHint,
      challenge,
    },
  };
}
