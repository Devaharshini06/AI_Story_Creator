import type {
  AgeGroup,
  PersonalityTrait,
  RelationshipType,
  SpeciesId,
  StoryGenre,
  StoryLength,
  StoryMood,
} from "./types";

export const SPECIES: Array<{
  id: SpeciesId;
  label: string;
  emoji: string;
  blurb: string;
  color: string;
}> = [
  { id: "dragon", label: "Dragon", emoji: "🐉", blurb: "Scales, wings, and secret treasure maps", color: "#ff8a65" },
  { id: "robot", label: "Robot", emoji: "🤖", blurb: "Beeps, gadgets, and a very kind heart", color: "#7ec8ff" },
  { id: "wizard", label: "Wizard", emoji: "🧙", blurb: "Hats, sparkles, and pocket-sized spells", color: "#b388ff" },
  { id: "fairy", label: "Fairy", emoji: "🧚", blurb: "Tiny wings and glowing garden magic", color: "#ff9ed8" },
  { id: "elf", label: "Elf", emoji: "🧝", blurb: "Forest paths and animal friends", color: "#7dcea0" },
  { id: "alien", label: "Alien", emoji: "👽", blurb: "From a faraway star with curious eyes", color: "#80e27e" },
  { id: "dinosaur", label: "Dinosaur", emoji: "🦕", blurb: "Big stomps and even bigger hugs", color: "#66bb6a" },
  { id: "superhero", label: "Superhero", emoji: "🦸", blurb: "Capes, courage, and helping hands", color: "#ff6b6b" },
  { id: "mermaid", label: "Mermaid", emoji: "🧜", blurb: "Sea songs and shimmering tides", color: "#4dd0e1" },
  { id: "custom", label: "Custom", emoji: "✨", blurb: "Invent a brand-new kind of friend", color: "#ffd54f" },
];

export const PERSONALITIES: Array<{ id: PersonalityTrait; label: string; emoji: string }> = [
  { id: "brave", label: "Brave", emoji: "🦁" },
  { id: "funny", label: "Funny", emoji: "😂" },
  { id: "shy", label: "Shy", emoji: "🌸" },
  { id: "curious", label: "Curious", emoji: "🔍" },
  { id: "clever", label: "Clever", emoji: "🧠" },
  { id: "kind", label: "Kind", emoji: "💛" },
  { id: "mischievous", label: "Mischievous", emoji: "🦊" },
  { id: "adventurous", label: "Adventurous", emoji: "🗺️" },
];

export const POWERS = [
  "Flying",
  "Invisibility",
  "Super strength",
  "Teleportation",
  "Talking to animals",
  "Time travel",
  "Fire magic",
  "Ice magic",
  "Healing",
  "Moonlight",
  "Gadget repair",
  "Shape-shifting",
];

export const GENRES: Array<{ id: StoryGenre; label: string; emoji: string }> = [
  { id: "bedtime", label: "Bedtime Story", emoji: "🌙" },
  { id: "funny", label: "Funny Adventure", emoji: "😂" },
  { id: "mystery", label: "Mystery", emoji: "🔮" },
  { id: "fantasy", label: "Fantasy", emoji: "🏰" },
  { id: "space", label: "Space Adventure", emoji: "🚀" },
  { id: "school", label: "School Adventure", emoji: "🎒" },
  { id: "superhero", label: "Superhero Adventure", emoji: "🦸" },
  { id: "friendship", label: "Friendship Story", emoji: "🤝" },
  { id: "custom", label: "Custom", emoji: "✏️" },
];

export const LENGTHS: Array<{ id: StoryLength; label: string; hint: string }> = [
  { id: "short", label: "Short", hint: "A cozy snack of a tale" },
  { id: "medium", label: "Medium", hint: "A just-right adventure" },
  { id: "long", label: "Long", hint: "A big chapter book feeling" },
];

export const AGES: Array<{ id: AgeGroup; label: string }> = [
  { id: "5-7", label: "Ages 5–7" },
  { id: "8-10", label: "Ages 8–10" },
  { id: "10-12", label: "Ages 10–12" },
];

export const MOODS: Array<{ id: StoryMood; label: string; emoji: string }> = [
  { id: "funny", label: "Funny", emoji: "😄" },
  { id: "magical", label: "Magical", emoji: "✨" },
  { id: "exciting", label: "Exciting", emoji: "⚡" },
  { id: "calm", label: "Calm", emoji: "🍃" },
  { id: "mysterious", label: "Mysterious", emoji: "🌙" },
  { id: "heartwarming", label: "Heartwarming", emoji: "💖" },
];

export const SETTINGS = [
  "Enchanted Forest",
  "Space",
  "Underwater Kingdom",
  "Magical School",
  "Dinosaur Island",
  "Candy Planet",
  "Cloud Castle",
  "Secret Library",
];

export const RELATIONSHIP_TYPES: Array<{ id: RelationshipType; label: string }> = [
  { id: "best-friends", label: "Best friends" },
  { id: "siblings", label: "Brothers / sisters" },
  { id: "rivals", label: "Rivals" },
  { id: "teammates", label: "Teammates" },
  { id: "mentor-student", label: "Mentor and student" },
  { id: "secret-friends", label: "Secret friends" },
];

export const CHALLENGES = [
  "Tell a story where the hero loses their powers.",
  "Create a story where two rivals become friends.",
  "Create a story where the characters travel through time.",
  "Create a story with a surprising but happy ending.",
  "Create a story where the smallest character saves everyone.",
];

export function speciesLabel(id: SpeciesId, custom?: string) {
  if (id === "custom" && custom?.trim()) return custom.trim();
  return SPECIES.find((item) => item.id === id)?.label ?? "Friend";
}

export function speciesEmoji(id: SpeciesId) {
  return SPECIES.find((item) => item.id === id)?.emoji ?? "✨";
}

export function speciesColor(id: SpeciesId) {
  return SPECIES.find((item) => item.id === id)?.color ?? "#ffd54f";
}
