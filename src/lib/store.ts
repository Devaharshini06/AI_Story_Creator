import { useSyncExternalStore } from "react";
import type { Character, Relationship, Story } from "./types";

const KEY = "storyverse.v1";
const SELECTED_KEY = "storyverse.selected";

type Store = {
  characters: Character[];
  relationships: Relationship[];
  stories: Story[];
};

const EMPTY_STORE: Store = { characters: [], relationships: [], stories: [] };
const EMPTY_IDS: string[] = [];

let storeCache: Store = EMPTY_STORE;
let storeRaw: string | null | undefined;
let selectedCache: string[] = EMPTY_IDS;
let selectedRaw: string | null | undefined;

function cloneStore(store: Store): Store {
  return {
    characters: [...store.characters],
    relationships: [...store.relationships],
    stories: [...store.stories],
  };
}

export function getStore(): Store {
  if (typeof window === "undefined") return EMPTY_STORE;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === storeRaw) return storeCache;
    storeRaw = raw;
    if (!raw) {
      storeCache = EMPTY_STORE;
      return EMPTY_STORE;
    }
    const parsed = JSON.parse(raw) as Partial<Store>;
    storeCache = {
      characters: parsed.characters ?? [],
      relationships: parsed.relationships ?? [],
      stories: parsed.stories ?? [],
    };
    return storeCache;
  } catch {
    storeRaw = null;
    storeCache = EMPTY_STORE;
    return EMPTY_STORE;
  }
}

function write(store: Store) {
  const raw = JSON.stringify(store);
  localStorage.setItem(KEY, raw);
  storeCache = store;
  storeRaw = raw;
  window.dispatchEvent(new Event("storyverse-change"));
}

function mutableStore() {
  return cloneStore(getStore());
}

export function upsertCharacter(character: Character) {
  const store = mutableStore();
  const index = store.characters.findIndex((item) => item.id === character.id);
  const isNew = index < 0;
  if (index >= 0) store.characters[index] = character;
  else store.characters.unshift(character);
  write(store);
  if (isNew) {
    const ids = getSelectedIds();
    if (!ids.includes(character.id)) setSelectedIds([character.id, ...ids]);
  }
}

export function deleteCharacter(id: string) {
  const store = mutableStore();
  store.characters = store.characters.filter((item) => item.id !== id);
  store.relationships = store.relationships.filter(
    (item) => item.characterA !== id && item.characterB !== id,
  );
  write(store);
  setSelectedIds(getSelectedIds().filter((item) => item !== id));
}

export function upsertRelationship(relationship: Relationship) {
  const store = mutableStore();
  const same = store.relationships.findIndex(
    (item) =>
      item.id === relationship.id ||
      (item.characterA === relationship.characterA &&
        item.characterB === relationship.characterB) ||
      (item.characterA === relationship.characterB &&
        item.characterB === relationship.characterA),
  );
  if (same >= 0) store.relationships[same] = relationship;
  else store.relationships.push(relationship);
  write(store);
}

export function deleteRelationship(id: string) {
  const store = mutableStore();
  store.relationships = store.relationships.filter((item) => item.id !== id);
  write(store);
}

export function saveStory(story: Story) {
  const store = mutableStore();
  const index = store.stories.findIndex((item) => item.id === story.id);
  if (index >= 0) store.stories[index] = story;
  else store.stories.unshift(story);
  write(store);
}

export function deleteStory(id: string) {
  const store = mutableStore();
  store.stories = store.stories.filter((item) => item.id !== id);
  write(store);
}

export function getSelectedIds(): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = localStorage.getItem(SELECTED_KEY);
    if (raw === selectedRaw) return selectedCache;
    selectedRaw = raw;
    if (!raw) {
      selectedCache = EMPTY_IDS;
      return EMPTY_IDS;
    }
    selectedCache = JSON.parse(raw) as string[];
    return selectedCache;
  } catch {
    selectedRaw = null;
    selectedCache = EMPTY_IDS;
    return EMPTY_IDS;
  }
}

export function setSelectedIds(ids: string[]) {
  const next = ids.length === 0 ? EMPTY_IDS : ids;
  const raw = JSON.stringify(next);
  localStorage.setItem(SELECTED_KEY, raw);
  selectedCache = next;
  selectedRaw = raw;
  window.dispatchEvent(new Event("storyverse-change"));
}

export function toggleSelected(id: string) {
  const current = getSelectedIds();
  setSelectedIds(current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
}

function getServerStore() {
  return EMPTY_STORE;
}

function getServerSelectedIds() {
  return EMPTY_IDS;
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key && event.key !== KEY && event.key !== SELECTED_KEY) return;
    storeRaw = undefined;
    selectedRaw = undefined;
    callback();
  };
  window.addEventListener("storyverse-change", callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("storyverse-change", callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStoryStore() {
  return useSyncExternalStore(subscribe, getStore, getServerStore);
}

export function useSelectedIds() {
  return useSyncExternalStore(subscribe, getSelectedIds, getServerSelectedIds);
}
