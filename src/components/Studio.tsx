"use client";

import { useEffect, useMemo, useState } from "react";
import { CompareSlider } from "@/components/CompareSlider";
import { MagicLoader } from "@/components/MagicLoader";
import { PhotoDropzone } from "@/components/PhotoDropzone";
import { SpeciesGrid } from "@/components/SpeciesGrid";
import { SPECIES, type Species } from "@/lib/species";

type StudioState = "craft" | "casting" | "reveal";

export function Studio({ aiReady }: { aiReady: boolean }) {
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [species, setSpecies] = useState<Species | null>(SPECIES[0]);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [state, setState] = useState<StudioState>("craft");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const canTransform = Boolean(photoFile && species && state !== "casting");

  const status = useMemo(() => {
    if (!aiReady) return "Add a Gemini API key to wake the studio.";
    if (!photoFile) return "Start with a photo of you.";
    if (!species) return "Choose the species you want to become.";
    return `Ready to become ${species.name}.`;
  }, [aiReady, photoFile, species]);

  async function transform() {
    if (!photoFile || !species) return;
    setState("casting");
    setError(null);
    setResultUrl(null);

    const body = new FormData();
    body.append("photo", photoFile);
    body.append("speciesId", species.id);

    try {
      const response = await fetch("/api/transform", { method: "POST", body });
      const data = (await response.json()) as { image?: string; error?: string };
      if (!response.ok || !data.image) {
        throw new Error(data.error || "The creature form did not appear.");
      }
      setResultUrl(data.image);
      setState("reveal");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The magic fizzled.");
      setState("craft");
    }
  }

  function resetPhoto() {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoFile(null);
    setPhotoUrl(null);
    setResultUrl(null);
    setState("craft");
    setError(null);
  }

  function downloadResult() {
    if (!resultUrl || !species) return;
    const link = document.createElement("a");
    link.href = resultUrl;
    link.download = `fableform-${species.id}.png`;
    link.click();
  }

  return (
    <section id="studio" className="mx-auto max-w-6xl px-5 pb-24">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-gold">The studio</p>
          <h2 className="mt-2 font-display text-4xl text-ivory sm:text-5xl">Become your creature</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-mist/75">{status}</p>
      </div>

      {!aiReady ? (
        <div className="mb-6 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-ivory">
          Create a free key at{" "}
          <a
            className="text-gold underline underline-offset-4"
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
          >
            Google AI Studio
          </a>
          , then add <code className="text-gold">GEMINI_API_KEY</code> to <code>.env.local</code> and restart.
        </div>
      ) : null}

      {state === "casting" && photoUrl && species ? (
        <MagicLoader species={species} photoUrl={photoUrl} />
      ) : null}

      {state === "reveal" && photoUrl && resultUrl && species ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <CompareSlider before={photoUrl} after={resultUrl} speciesName={species.name} />
          <div className="flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Your new form</p>
            <h3 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">
              You, as {species.name}
            </h3>
            <p className="mt-4 max-w-md leading-7 text-mist/80">
              Same person. New species. Drag the slider to see the change, then save the portrait or try another creature with the same photo.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {species.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-white/12 px-3 py-1 text-xs text-mist"
                >
                  {trait}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={downloadResult} className="btn-gold">
                Download portrait
              </button>
              <button
                type="button"
                onClick={() => {
                  setResultUrl(null);
                  setState("craft");
                }}
                className="btn-ghost"
              >
                Try another species
              </button>
              <button type="button" onClick={resetPhoto} className="btn-ghost">
                New photo
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {state === "craft" ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <PhotoDropzone
            previewUrl={photoUrl}
            onPhoto={(file, preview) => {
              if (photoUrl) URL.revokeObjectURL(photoUrl);
              setPhotoFile(file);
              setPhotoUrl(preview);
              setResultUrl(null);
              setError(null);
            }}
            onClear={resetPhoto}
          />
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-3xl text-ivory">Choose your species</h3>
              <p className="mt-2 text-sm leading-6 text-mist/75">
                Every option is family-friendly and photorealistic. The result keeps your face, then writes the creature over it.
              </p>
            </div>
            <SpeciesGrid selected={species} onSelect={setSpecies} />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-mist/70">
                {species ? `Selected: ${species.name}` : "Pick a creature"}
              </p>
              <button
                type="button"
                disabled={!canTransform}
                onClick={() => void transform()}
                className="btn-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                Turn me into {species?.name ?? "a creature"}
              </button>
            </div>
            {error ? <p className="text-sm text-ember">{error}</p> : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
