"use client";

import { useRef, useState } from "react";

type CompareSliderProps = {
  before: string;
  after: string;
  speciesName: string;
};

export function CompareSlider({ before, after, speciesName }: CompareSliderProps) {
  const [position, setPosition] = useState(54);
  const frameRef = useRef<HTMLDivElement>(null);

  function moveTo(clientX: number) {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(94, Math.max(6, next)));
  }

  return (
    <div
      ref={frameRef}
      className="relative aspect-[3/4] w-full cursor-ew-resize overflow-hidden rounded-[28px] border border-white/12 bg-night shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        moveTo(event.clientX);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event.clientX);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={after} alt={`You as ${speciesName}`} className="absolute inset-0 h-full w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={before}
        alt="Your original photo"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <div
        className="absolute inset-y-0 z-10 w-1 bg-gold shadow-[0_0_18px_rgba(232,196,122,0.8)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-night text-gold">
          ↔
        </div>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-mist">
        You
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-gold/90 px-3 py-1 text-xs uppercase tracking-[0.18em] text-night">
        {speciesName}
      </span>
    </div>
  );
}
