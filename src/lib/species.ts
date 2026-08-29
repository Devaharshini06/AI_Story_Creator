export type Species = {
  id: string;
  name: string;
  tagline: string;
  accent: string;
  glow: string;
  image: string;
  traits: string[];
  transform: string;
};

export const SPECIES: Species[] = [
  {
    id: "dragonkin",
    name: "Dragonkin",
    tagline: "Scales, warmth, and quiet fire",
    accent: "#ff9a62",
    glow: "rgba(255, 154, 98, 0.45)",
    image: "/species/species-dragonkin.webp",
    traits: ["amber scales", "graceful horns", "ember eyes"],
    transform:
      "Turn them into an elegant humanoid dragonkin: fine amber-bronze scales along the temples, cheekbones, and collarbone, small graceful horns, warm gold-amber eyes, a hint of wings behind the shoulders, and modest bronze fantasy clothing. Keep them majestic and kind, never monstrous or scary.",
  },
  {
    id: "elf",
    name: "High Elf",
    tagline: "Moonlit forests and old songs",
    accent: "#7ee0c8",
    glow: "rgba(126, 224, 200, 0.4)",
    image: "/species/species-elf.webp",
    traits: ["pointed ears", "luminous eyes", "silver-gold hair"],
    transform:
      "Turn them into a high elf: delicate pointed ears, luminous forest-green or silver eyes, refined facial features, hair with a moonlight sheen and tiny leaves, and modest forest-green fantasy clothing. Keep the look serene, woodland, and photorealistic.",
  },
  {
    id: "merfolk",
    name: "Merfolk",
    tagline: "Sea-glass eyes and tide-light",
    accent: "#5ad1e6",
    glow: "rgba(90, 209, 230, 0.42)",
    image: "/species/species-merfolk.webp",
    traits: ["pearl scales", "tide-lit hair", "ocean glow"],
    transform:
      "Turn them into merfolk: iridescent teal and pearl scales along the jaw, neck, and collarbone, sea-glass eyes, hair that looks wet and luminous with tiny shells, modest ocean-inspired clothing, and underwater caustic lighting. Keep it wondrous and family-friendly.",
  },
  {
    id: "fairy",
    name: "Fairy",
    tagline: "Wings, fireflies, and dusk magic",
    accent: "#f4b8e1",
    glow: "rgba(244, 184, 225, 0.45)",
    image: "/species/species-fairy.webp",
    traits: ["shimmer wings", "glow-freckles", "petal light"],
    transform:
      "Turn them into a fairy: translucent shimmering butterfly-like wings, glowing freckles, flower-petal highlights in the hair, kind bright eyes, modest woodland clothing, and warm firefly lighting. Keep them the same size as the person in the photo, magical but realistic.",
  },
  {
    id: "phoenix",
    name: "Phoenixborn",
    tagline: "Living fire that feels like hope",
    accent: "#ff7a4d",
    glow: "rgba(255, 122, 77, 0.45)",
    image: "/species/species-phoenix.webp",
    traits: ["fire plumage", "ember halo", "sunrise gold"],
    transform:
      "Turn them into a phoenixborn: warm gold and crimson feathers along the hairline and shoulders, kind glowing ember eyes, a soft halo of sparks, and modest bronze-and-cream fantasy clothing. The fire should feel hopeful and beautiful, never destructive or frightening.",
  },
  {
    id: "unicorn",
    name: "Unicorn Kin",
    tagline: "Starlight mane and a spiral horn",
    accent: "#d8b4fe",
    glow: "rgba(216, 180, 254, 0.45)",
    image: "/species/species-unicorn.webp",
    traits: ["spiral horn", "pearlescent glow", "constellation freckles"],
    transform:
      "Turn them into unicorn kin: a single elegant pearlescent spiral horn, starlight highlights in the hair, gentle violet or silver eyes, faint constellation freckles, and modest cream-and-gold clothing. Keep the look tender, luminous, and all-ages.",
  },
  {
    id: "fox",
    name: "Fox Spirit",
    tagline: "Autumn ears and clever kindness",
    accent: "#f59e58",
    glow: "rgba(245, 158, 88, 0.42)",
    image: "/species/species-fox.webp",
    traits: ["fox ears", "warm amber eyes", "autumn cloak"],
    transform:
      "Turn them into a fox spirit: fluffy fox ears matching their hair color with rust-orange accents, a few soft whisker marks, warm amber eyes, a hint of a fluffy tail, and modest autumn-colored clothing. Keep it playful, cozy, and family-friendly — never sensualized.",
  },
  {
    id: "owlfolk",
    name: "Owlfolk",
    tagline: "Night wisdom and feathered calm",
    accent: "#c9b896",
    glow: "rgba(201, 184, 150, 0.4)",
    image: "/species/species-owlfolk.webp",
    traits: ["ear tufts", "feathered brows", "moonlight"],
    transform:
      "Turn them into owlfolk: soft feathered brows and ear tufts, large kind golden-brown eyes, subtle feathers along the hairline and shoulders, and modest midnight-blue clothing. Keep them scholarly, gentle, and not scary.",
  },
  {
    id: "dryad",
    name: "Dryad",
    tagline: "Living wood, moss, and wildflowers",
    accent: "#86c98a",
    glow: "rgba(134, 201, 138, 0.42)",
    image: "/species/species-dryad.webp",
    traits: ["bark filigree", "moss", "wildflowers"],
    transform:
      "Turn them into a dryad: living bark and moss textures along the temples and shoulders, tiny wildflowers in the hair, kind green eyes, and modest leaf-and-linen clothing. Keep the woodland magic photorealistic and peaceful.",
  },
  {
    id: "starkin",
    name: "Star Kin",
    tagline: "Constellations written on the skin",
    accent: "#8ab4ff",
    glow: "rgba(138, 180, 255, 0.45)",
    image: "/species/species-starkin.webp",
    traits: ["star marks", "nebula hair", "silver-blue eyes"],
    transform:
      "Turn them into star kin: faint constellation markings on the skin, galaxy-colored highlights in the hair, luminous silver-blue eyes, and modest midnight robes with subtle star embroidery. Cosmic, calm, and family-friendly.",
  },
  {
    id: "frostborn",
    name: "Frostborn",
    tagline: "Winter light and crystal quiet",
    accent: "#9be7ff",
    glow: "rgba(155, 231, 255, 0.42)",
    image: "/species/species-frostborn.webp",
    traits: ["ice crystals", "frost hair", "arctic light"],
    transform:
      "Turn them into a frostborn ice spirit: crystalline frost highlights in the hair, icy-blue kind eyes, delicate ice-crystal details, and modest winter-white clothing. Keep it sparkling and gentle, never harsh or threatening.",
  },
  {
    id: "sunlion",
    name: "Sun Lion",
    tagline: "A golden mane and a brave heart",
    accent: "#f3c14d",
    glow: "rgba(243, 193, 77, 0.45)",
    image: "/species/species-sunlion.webp",
    traits: ["golden mane", "kind cat eyes", "sun marks"],
    transform:
      "Turn them into a sun lion: a warm golden mane-like halo of hair, subtle feline nose and kind amber cat eyes, tiny sun-mark freckles, and modest gold-and-cream clothing. Proud, gentle, and all-ages — never aggressive.",
  },
];

export function getSpecies(id: string) {
  return SPECIES.find((species) => species.id === id);
}
