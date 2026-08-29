import type { Species } from "./species";

export function buildTransformPrompt(species: Species) {
  return [
    `Transform this photograph into a photorealistic cinematic portrait of the same people as ${species.name}.`,
    "",
    "IDENTITY LOCK (do not break this):",
    "- This must still be clearly the same unique people. Friends and family should recognize them instantly.",
    "- Keep each person's apparent age, face shape, expression, pose, camera angle, and relative position.",
    "- Keep distinctive features (eyes, nose, mouth, freckles, glasses, hairstyle direction) and translate them into this species.",
    "- If more than one person is clearly visible, transform every person into this species while keeping each likeness.",
    "- Do not add extra people. Do not change anyone into a different age.",
    "",
    "SPECIES:",
    species.transform,
    "",
    "STYLE:",
    "- Photorealistic, like a movie still or a National Geographic portrait of a mythical being",
    "- Family-friendly, wondrous, G-rated, all ages",
    "- Modest fantasy clothing appropriate for children and families",
    "- Not scary, grotesque, gory, monstrous, or sensual",
    "- Cinematic lighting that matches the species world",
    "- Vertical portrait, 3:4, no text, watermark, logo, or picture frame",
    "",
    "Return only the transformed image.",
  ].join("\n");
}
