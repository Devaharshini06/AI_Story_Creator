import { loadEnvConfig } from "@next/env";

export function getGeminiApiKey() {
  const { combinedEnv, parsedEnv } = loadEnvConfig(
    process.cwd(),
    true,
    undefined,
    true,
  );

  return (
    combinedEnv.GEMINI_API_KEY?.trim() ||
    parsedEnv?.GEMINI_API_KEY?.trim() ||
    process.env.GEMINI_API_KEY?.trim() ||
    combinedEnv.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    combinedEnv.GOOGLE_API_KEY?.trim() ||
    process.env.GOOGLE_API_KEY?.trim() ||
    ""
  );
}
