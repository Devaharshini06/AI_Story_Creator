export type PersonalityTrait =
  | "brave"
  | "funny"
  | "shy"
  | "curious"
  | "clever"
  | "kind"
  | "mischievous"
  | "adventurous";

export type SpeciesId =
  | "dragon"
  | "robot"
  | "wizard"
  | "fairy"
  | "elf"
  | "alien"
  | "dinosaur"
  | "superhero"
  | "mermaid"
  | "custom";

export type RelationshipType =
  | "best-friends"
  | "siblings"
  | "rivals"
  | "teammates"
  | "mentor-student"
  | "secret-friends";

export type StoryGenre =
  | "bedtime"
  | "funny"
  | "mystery"
  | "fantasy"
  | "space"
  | "school"
  | "superhero"
  | "friendship"
  | "custom";

export type StoryLength = "short" | "medium" | "long";
export type AgeGroup = "5-7" | "8-10" | "10-12";
export type StoryMood =
  | "funny"
  | "magical"
  | "exciting"
  | "calm"
  | "mysterious"
  | "heartwarming";

export type Character = {
  id: string;
  name: string;
  species: SpeciesId;
  customSpecies?: string;
  age: string;
  personality: PersonalityTrait[];
  powers: string[];
  favorites: string;
  dislikes: string;
  strengths: string;
  weaknesses: string;
  specialAbilities: string;
  description: string;
  createdAt: string;
  updatedAt: string;
};

export type Relationship = {
  id: string;
  characterA: string;
  characterB: string;
  type: RelationshipType;
};

export type Chapter = {
  title: string;
  content: string;
};

export type Story = {
  id: string;
  title: string;
  summary: string;
  genre: StoryGenre;
  customGenre?: string;
  setting: string;
  mood: StoryMood;
  length: StoryLength;
  ageGroup: AgeGroup;
  plotHint: string;
  challenge: string;
  characterIds: string[];
  charactersUsed: string[];
  lesson: string;
  chapters: Chapter[];
  createdAt: string;
  updatedAt: string;
};

export type StoryRequest = {
  characters: Array<{
    name: string;
    species: string;
    age: string;
    personality: string[];
    powers: string[];
    favorites: string;
    dislikes: string;
    strengths: string;
    weaknesses: string;
    specialAbilities: string;
    description: string;
  }>;
  relationships: Array<{
    a: string;
    b: string;
    type: string;
  }>;
  storySettings: {
    genre: string;
    length: StoryLength;
    mood: StoryMood;
    setting: string;
    ageGroup: AgeGroup;
    plotHint: string;
    challenge: string;
  };
};

export type GeneratedStory = {
  title: string;
  summary: string;
  chapters: Chapter[];
  characters_used: string[];
  lesson: string;
};
