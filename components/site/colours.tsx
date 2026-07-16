"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const SWATCHES = [
  { color: "#8a5a34", name: "Cinnamon Brown" },
  { color: "#4d4f4a", name: "Slate Charcoal" },
  { color: "#b9925a", name: "Desert Sand" },
  { color: "#6b7566", name: "Olive Stone" },
  { color: "#7a3b30", name: "Terracotta Red" },
];

export function Colours() {
  const [active, setActive] = useState(SWATCHES[0]);

  return (
    <section id="colours" className="py-16 sm:py-26">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-[70px]">
        <div>
          <span className="font-mono text-[0.72rem] tracking-[0.18em] text-resin-dark uppercase">
            Colour Sealing
          </span>
          <h2 className="mt-3.5 text-[clamp(2.2rem,4.5vw,3rem)]">
            Pick a tone,
            <br />
            see it settle in.
          </h2>
          <p className="mt-4.5 max-w-[440px] text-charcoal-2/78">
            Colour sealers soak into the concrete rather than sitting on top, so the tone shifts
            with light instead of looking painted on. These are five of our regular blends — tap
            one to preview it.
          </p>

          <div className="mt-8.5 flex flex-wrap gap-3.5">
            {SWATCHES.map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                style={{ background: swatch.color }}
                onClick={() => setActive(swatch)}
                aria-label={swatch.name}
                aria-pressed={active.name === swatch.name}
                className={cn(
                  "h-11 w-11 rounded-full border-[3px] border-transparent shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)] transition-transform hover:-translate-y-0.75",
                  active.name === swatch.name && "border-charcoal",
                )}
              />
            ))}
          </div>
          <p className="mt-4 font-mono text-[0.75rem] tracking-[0.08em] text-charcoal-2 uppercase">
            {active.name}
          </p>
        </div>

        <div
          className="relative aspect-[16/10] overflow-hidden rounded-[3px] shadow-[0_24px_50px_rgba(27,26,24,0.22)] transition-[background] duration-[400ms]"
          style={{ background: active.color }}
        >
          <div className="absolute inset-0 mix-blend-screen [background:linear-gradient(120deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_30%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.18)_100%)]" />
          <svg
            className="absolute inset-0 h-full w-full opacity-50"
            viewBox="0 0 400 250"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="#f8f6f1" opacity="0.4">
              <circle cx="30" cy="40" r="2" />
              <circle cx="100" cy="90" r="1.6" />
              <circle cx="180" cy="30" r="2.2" />
              <circle cx="260" cy="110" r="1.8" />
              <circle cx="340" cy="60" r="2" />
              <circle cx="60" cy="160" r="1.7" />
              <circle cx="150" cy="190" r="2.1" />
              <circle cx="230" cy="200" r="1.6" />
              <circle cx="310" cy="170" r="1.9" />
              <circle cx="380" cy="210" r="1.5" />
              <circle cx="20" cy="220" r="1.8" />
              <circle cx="200" cy="120" r="1.5" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
