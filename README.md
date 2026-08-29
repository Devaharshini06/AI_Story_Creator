# StoryVerse

A playful AI storytelling studio for kids: invent characters, send them on adventures, and keep the story going.

This app uses **text-only** Gemini models. It does not call Gemini image generation.

## How to run

1. Copy `.env.example` to `.env.local`.
2. Add a Google AI Studio key as `GEMINI_API_KEY`.
3. Install and start:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Try the demo

1. Open **My Characters** and tap **Meet Luna, Pip & Milo** (or create your own).
2. Add friends to a story.
3. Choose a bedtime story in the Enchanted Forest.
4. Tap **Create My Story**.
5. Read chapter by chapter, then **Continue the Adventure**.

Characters and stories are saved in your browser (localStorage). No account is required.

## API

- `POST /api/story/generate` — create a structured story
- `POST /api/story/continue` — add the next chapter
- `GET /api/ready` — whether `GEMINI_API_KEY` is loaded
