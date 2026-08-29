import { getGeminiApiKey } from "@/lib/gemini-key";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ ready: Boolean(getGeminiApiKey()) });
}
