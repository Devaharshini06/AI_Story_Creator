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

  const record = body as Record<string, unknown>;
  const parsed = parseStoryRequest(body);
  const previous = record.previous as { title?: string; chapters?: Array<{ title?: string; content?: string }> } | undefined;
  if (!parsed || !previous?.title || !Array.isArray(previous.chapters) || previous.chapters.length === 0) {
    return Response.json({ error: "Open a saved story first, then continue the adventure." }, { status: 400 });
  }

  const previousStory = {
    title: String(previous.title).slice(0, 90),
    chapters: previous.chapters
      .slice(0, 12)
      .map((chapter) => ({
        title: String(chapter.title || "Chapter").slice(0, 80),
        content: String(chapter.content || "").slice(0, 4000),
      })),
  };

  try {
    const story = await generateStoryJson(buildStoryPrompt(parsed, "continue", previousStory));
    if (story.chapters.length <= previousStory.chapters.length) {
      story.chapters = [
        ...previousStory.chapters,
        story.chapters[story.chapters.length - 1],
      ];
    }
    story.title = previousStory.title;
    return Response.json(story);
  } catch (error) {
    const message = error instanceof Error ? error.message : "The next chapter got stuck.";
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
