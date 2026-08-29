const MAX_EDGE = 1280;
const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

export async function preparePhoto(file: File) {
  if (!ALLOWED.has(file.type)) {
    throw new Error("Please use a JPG, PNG, or WebP photo.");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("That photo is a bit too large. Try one under 8 MB.");
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not read that photo.");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (next) => (next ? resolve(next) : reject(new Error("Could not prepare that photo."))),
      "image/jpeg",
      0.9,
    );
  });

  const prepared = new File([blob], "portrait.jpg", { type: "image/jpeg" });
  return {
    file: prepared,
    previewUrl: URL.createObjectURL(blob),
  };
}
