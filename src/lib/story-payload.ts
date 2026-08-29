import { speciesLabel } from "./catalog";
import type { Character, Relationship, StoryRequest } from "./types";

export function toStoryPayload(
  characters: Character[],
  relationships: Relationship[],
  settings: StoryRequest["storySettings"],
): StoryRequest {
  const ids = new Set(characters.map((item) => item.id));
  return {
    characters: characters.map((character) => ({
      name: character.name,
      species: speciesLabel(character.species, character.customSpecies),
      age: character.age,
      personality: character.personality,
      powers: character.powers,
      favorites: character.favorites,
      dislikes: character.dislikes,
      strengths: character.strengths,
      weaknesses: character.weaknesses,
      specialAbilities: character.specialAbilities,
      description: character.description,
    })),
    relationships: relationships
      .filter((item) => ids.has(item.characterA) && ids.has(item.characterB))
      .map((item) => ({
        a: characters.find((character) => character.id === item.characterA)?.name ?? "",
        b: characters.find((character) => character.id === item.characterB)?.name ?? "",
        type: item.type,
      })),
    storySettings: settings,
  };
}
