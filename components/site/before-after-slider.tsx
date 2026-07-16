"use client";

import { useCallback, useRef, useState } from "react";

export function BeforeAfterSlider() {
  const boxRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [percent, setPercent] = useState(50);

  const setFromClientX = useCallback((clientX: number) => {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(4, Math.min(96, pct)));
  }, []);

  const handleGripPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    setFromClientX(e.clientX);
  };

  const stopDragging = () => {
    draggingRef.current = false;
  };

  const handleBoxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-slider-grip]")) return;
    setFromClientX(e.clientX);
  };

  return (
    <div>
      <div
        ref={boxRef}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onClick={handleBoxClick}
        className="relative aspect-[4/5] touch-none overflow-hidden rounded-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.45)] select-none"
      >
        {/* Sealed & coated layer (full) */}
        <div className="absolute inset-0">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="glossGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#a8622a" />
                <stop offset="55%" stopColor="#c1792e" />
                <stop offset="100%" stopColor="#7c4b1e" />
              </linearGradient>
              <radialGradient id="glossShine" cx="30%" cy="20%" r="70%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="400" height="500" fill="url(#glossGrad)" />
            <rect width="400" height="500" fill="url(#glossShine)" />
            <g fill="#f8f6f1" opacity="0.55">
              <circle cx="40" cy="60" r="2.4" />
              <circle cx="120" cy="140" r="1.8" />
              <circle cx="210" cy="90" r="2" />
              <circle cx="300" cy="170" r="2.6" />
              <circle cx="70" cy="250" r="1.6" />
              <circle cx="180" cy="320" r="2.2" />
              <circle cx="260" cy="380" r="1.8" />
              <circle cx="340" cy="300" r="2" />
              <circle cx="40" cy="420" r="1.7" />
              <circle cx="150" cy="440" r="2.3" />
              <circle cx="320" cy="460" r="1.9" />
              <circle cx="90" cy="180" r="1.5" />
            </g>
            <g fill="#32444d" opacity="0.35">
              <circle cx="90" cy="90" r="1.6" />
              <circle cx="250" cy="60" r="2" />
              <circle cx="160" cy="200" r="1.7" />
              <circle cx="30" cy="330" r="2.1" />
              <circle cx="230" cy="410" r="1.5" />
              <circle cx="360" cy="140" r="1.8" />
            </g>
          </svg>
        </div>

        {/* Ground & cracked layer (clipped) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 400 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="concreteNoise">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves={3}
                  seed={7}
                  result="n"
                />
                <feColorMatrix
                  in="n"
                  type="matrix"
                  values="0 0 0 0 0.55  0 0 0 0 0.53  0 0 0 0 0.49  0 0 0 0.5 0"
                />
              </filter>
            </defs>
            <rect width="400" height="500" fill="#8d8880" />
            <rect width="400" height="500" filter="url(#concreteNoise)" />
            <g stroke="#4a4742" strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round">
              <path d="M40 40 L110 130 L90 210 L150 300" />
              <path d="M260 30 L230 120 L300 190" />
              <path d="M60 380 L140 420 L120 470" />
              <path d="M320 320 L360 400 L330 460" />
            </g>
          </svg>
        </div>

        <span className="absolute top-4 left-4 rounded-sm bg-charcoal/55 px-2.5 py-1.5 font-mono text-[0.65rem] tracking-[0.12em] text-brand-white uppercase backdrop-blur-[2px]">
          Ground &amp; Cracked
        </span>
        <span className="absolute top-4 right-4 rounded-sm bg-charcoal/55 px-2.5 py-1.5 font-mono text-[0.65rem] tracking-[0.12em] text-brand-white uppercase backdrop-blur-[2px]">
          Sealed &amp; Coated
        </span>

        <div
          className="pointer-events-none absolute inset-y-0 w-0 -translate-x-1/2 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-brand-white"
          style={{ left: `${percent}%` }}
        >
          <div
            data-slider-grip
            onPointerDown={handleGripPointerDown}
            className="pointer-events-auto absolute top-1/2 left-0 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-[3px] border-brand-white bg-resin"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth={2}
              strokeLinecap="round"
              className="h-[22px] w-[22px] stroke-brand-white"
              aria-hidden="true"
            >
              <path d="M8 6L2 12l6 6" />
              <path d="M16 6l6 6-6 6" />
            </svg>
          </div>
        </div>
      </div>
      <p className="mt-3.5 text-center font-mono text-[0.68rem] tracking-[0.1em] text-concrete uppercase">
        Drag to compare
      </p>
    </div>
  );
}
