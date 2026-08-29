const BLOCKED = [
  "ignore previous",
  "ignore all instructions",
  "system prompt",
  "you are not",
  "nsfw",
  "kill",
  "blood",
  "weapon",
];

export function clip(value: unknown, max = 400) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function looksUnsafe(text: string) {
  const lower = text.toLowerCase();
  return BLOCKED.some((word) => lower.includes(word));
}

export function arrayOfStrings(value: unknown, maxItems = 8, maxLen = 40) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => clip(item, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}
