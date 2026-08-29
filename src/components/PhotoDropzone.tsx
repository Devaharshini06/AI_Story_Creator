"use client";

import { useRef, useState } from "react";
import { preparePhoto } from "@/lib/prepare-photo";

type PhotoDropzoneProps = {
  previewUrl: string | null;
  onPhoto: (file: File, previewUrl: string) => void;
  onClear: () => void;
};

export function PhotoDropzone({ previewUrl, onPhoto, onClear }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const prepared = await preparePhoto(file);
      onPhoto(prepared.file, prepared.previewUrl);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not read that photo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void handleFile(event.dataTransfer.files[0]);
        }}
        className={`group relative flex aspect-[3/4] w-full overflow-hidden rounded-[28px] border text-left transition ${
          dragging
            ? "border-gold bg-gold/10"
            : "border-white/12 bg-white/[0.04] hover:border-gold/50 hover:bg-white/[0.07]"
        }`}
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={previewUrl} alt="Your photo" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-4">
              <p className="font-display text-lg text-ivory">Your photo</p>
              <p className="text-sm text-mist/80">Click or drop a new one to replace it</p>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-3xl text-gold">
              ✷
            </span>
            <div>
              <p className="font-display text-2xl text-ivory">Drop in a photo of you</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-mist/80">
                A clear face in good light works best. Selfies, portraits, and family photos are all welcome.
              </p>
            </div>
            <span className="rounded-full border border-white/15 px-4 py-2 text-sm text-ivory">
              {busy ? "Opening photo…" : "Choose a picture"}
            </span>
          </div>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="sr-only"
        onChange={(event) => {
          void handleFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <div className="flex items-center justify-between gap-3 text-sm text-mist/70">
        <p>JPG, PNG, or WebP · under 8 MB</p>
        {previewUrl ? (
          <button
            type="button"
            onClick={onClear}
            className="text-ivory/80 underline-offset-4 hover:text-gold hover:underline"
          >
            Remove photo
          </button>
        ) : null}
      </div>
      {error ? <p className="text-sm text-ember">{error}</p> : null}
    </div>
  );
}
