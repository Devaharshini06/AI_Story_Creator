import { buildStoryPrompt, generateStoryJson } from "@/lib/gemini-story";
import { parseStoryRequest } from "@/lib/parse-request";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: Request) {
  const limited = rateLimit(`story:${clientKey(request)}`);
  if (!limited.ok) {
    return Response.json(
      { error: "Whoa, slow down, super author! Try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "That story request got scrambled." }, { status: 400 });
  }

  const parsed = parseStoryRequest(body);
  if (!parsed) {
    return Response.json(
      { error: "Please pick at least one character and keep the ideas kind and kid-safe." },
      { status: 400 },
    );
  }

  try {
    const story = await generateStoryJson(buildStoryPrompt(parsed, "create"));
    return Response.json(story);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The story sparkles fizzled.";
    const status = message === "missing-key" ? 503 : 422;
    return Response.json(
      {
        error:
          message === "missing-key"
            ? "Add GEMINI_API_KEY to .env.local, then restart, so stories can be written."
            : message,
      },
      { status },
    );
  }
}
