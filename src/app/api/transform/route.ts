import { ApiError, GoogleGenAI } from "@google/genai";
import { getGeminiApiKey } from "@/lib/gemini-key";
import { buildTransformPrompt } from "@/lib/prompt";
import { getSpecies } from "@/lib/species";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_BYTES = 8 * 1024 * 1024;
const MODELS = ["gemini-3.1-flash-image"];

export async function POST(request: Request) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return Response.json(
      {
        error:
          "The studio needs a Gemini API key. Add GEMINI_API_KEY to .env.local, then restart the app.",
      },
      { status: 503 },
    );
  }

  const form = await request.formData();
  const speciesId = String(form.get("speciesId") ?? "");
  const photo = form.get("photo");
  const species = getSpecies(speciesId);

  if (!species) {
    return Response.json({ error: "Choose a creature species first." }, { status: 400 });
  }

  if (!(photo instanceof File) || photo.size === 0) {
    return Response.json({ error: "Please upload a photo of you." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(photo.type)) {
    return Response.json(
      { error: "Please use a JPG, PNG, or WebP photo." },
      { status: 400 },
    );
  }

  if (photo.size > MAX_BYTES) {
    return Response.json(
      { error: "That photo is a bit too large. Try one under 8 MB." },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await photo.arrayBuffer());
  const prompt = buildTransformPrompt(species);
  const ai = new GoogleGenAI({ apiKey });

  let lastError = "The magic fizzled. Please try again.";

  for (const model of MODELS) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            inlineData: {
              mimeType: photo.type || "image/jpeg",
              data: bytes.toString("base64"),
            },
          },
          { text: prompt },
        ],
        config: {
          responseModalities: ["TEXT", "IMAGE"],
          imageConfig: {
            aspectRatio: "3:4",
          },
        },
      });

      const image = extractImage(response);
      if (image) {
        return Response.json({
          image: `data:${image.mimeType};base64,${image.data}`,
          speciesId: species.id,
        });
      }

      const message = response.text?.trim();
      if (message) {
        lastError = friendlyModelMessage(message);
        continue;
      }

      const reason = response.candidates?.[0]?.finishReason;
      lastError = reason
        ? `Gemini stopped (${reason}). Try a clearer, well-lit photo of a face.`
        : `Gemini returned no image from ${model}. Try another photo.`;
    } catch (error) {
      console.error("[fableform] Gemini error", summarizeError(error), "model:", model);
      lastError = friendlyApiError(error);
    }
  }

  return Response.json({ error: lastError }, { status: 422 });
}

function extractImage(response: {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{
        inlineData?: { mimeType?: string; data?: unknown };
      }>;
    };
  }>;
  parts?: Array<{
    inlineData?: { mimeType?: string; data?: unknown };
  }>;
}) {
  const parts = [
    ...(response.parts ?? []),
    ...(response.candidates?.[0]?.content?.parts ?? []),
  ];
  for (const part of parts) {
    const raw = part.inlineData?.data;
    const data = toBase64(raw);
    if (data) {
      return {
        mimeType: part.inlineData?.mimeType || "image/png",
        data,
      };
    }
  }
  return null;
}

function toBase64(data: unknown) {
  if (typeof data === "string" && data.length > 0) return data;
  if (data instanceof Uint8Array) return Buffer.from(data).toString("base64");
  if (Buffer.isBuffer(data)) return data.toString("base64");
  return "";
}

function summarizeError(error: unknown) {
  if (error instanceof ApiError) {
    return {
      status: error.status,
      message: unwrapMessage(error.message),
    };
  }
  if (typeof error === "object" && error) {
    const record = error as {
      status?: number;
      message?: string;
      error?: { code?: number; message?: string; status?: string };
    };
    const nested = record.error;
    return {
      status: record.status || nested?.code || 0,
      message: unwrapMessage(nested?.message || record.message || JSON.stringify(error)),
    };
  }
  if (error instanceof Error) {
    return { status: 0, message: unwrapMessage(error.message) };
  }
  return { status: 0, message: unwrapMessage(String(error)) };
}

function unwrapMessage(message: string) {
  const trimmed = message.trim();
  try {
    const parsed = JSON.parse(trimmed) as {
      error?: { code?: number; message?: string };
      message?: string;
    };
    return parsed.error?.message || parsed.message || trimmed;
  } catch {
    return trimmed;
  }
}

function friendlyModelMessage(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("face") || lower.includes("person") || lower.includes("people")) {
    return "Try a clearer photo of a face, with good light, then transform again.";
  }
  if (lower.includes("safety") || lower.includes("policy")) {
    return "That photo could not be transformed. Please try a different family-friendly picture.";
  }
  return "The creature form did not appear this time. Try another photo or species.";
}

function friendlyApiError(error: unknown) {
  const { status, message } = summarizeError(error);
  const text = `${status} ${message}`.toLowerCase();

  if (status === 429 || /quota|resource exhausted|rate limit|billing|free_tier|limit:\s*0/i.test(text)) {
    return "This Google project has no image-generation quota (free-tier limit is 0). Enable billing on the AI Studio Cloud project that owns GEMINI_API_KEY. Creating a new API key does not add quota.";
  }
  if (status === 401 || status === 403 || /api key|permission|unauthor|forbidden/i.test(text)) {
    return "The Gemini API key was not accepted. Check GEMINI_API_KEY in Google AI Studio.";
  }
  if (status === 404 || /not found|is not found/i.test(text)) {
    return "That Gemini image model is not available on this key. Enable Gemini image models in Google AI Studio.";
  }
  if (status === 400 || /invalid argument|invalid_argument/i.test(text)) {
    return "Gemini rejected that request. Try a clear JPG photo of a face, then generate again.";
  }
  return message.slice(0, 180) || "The magic fizzled. Please try again in a moment.";
}
