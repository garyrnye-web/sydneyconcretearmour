import Image from "next/image";

const STATS = [
  { value: "5", label: "Core Services" },
  { value: "100%", label: "Onsite Quoting" },
  { value: "7 Days", label: "Booking Availability" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal">
      <svg
        className="absolute inset-0 h-full w-full opacity-50"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} result="noise" />
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.55  0 0 0 0 0.53  0 0 0 0 0.5  0 0 0 0.22 0"
            />
          </filter>
          <pattern
            id="grindlines"
            width="60"
            height="60"
            patternTransform="rotate(28)"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="0" x2="0" y2="60" stroke="#d9d5cc" strokeWidth="1" strokeOpacity="0.06" />
            <line x1="20" y1="0" x2="20" y2="60" stroke="#d9d5cc" strokeWidth="1" strokeOpacity="0.04" />
            <line x1="40" y1="0" x2="40" y2="60" stroke="#d9d5cc" strokeWidth="1" strokeOpacity="0.05" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" filter="url(#grain)" />
        <rect width="100%" height="100%" fill="url(#grindlines)" />
      </svg>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(27,26,24,0.2)_0%,rgba(27,26,24,0.55)_60%,var(--charcoal)_100%)]" />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-5 pt-24 sm:px-8">
        <div className="max-w-[760px]">
          <div className="mb-[22px] flex items-center gap-3">
            <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg bg-brand-white p-[5px]">
              <Image
                src="/logo.png"
                alt=""
                width={38}
                height={38}
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-mono text-[0.74rem] tracking-[0.14em] text-resin-light uppercase">
              Protect. Restore. Transform.
            </span>
          </div>

          <span className="font-mono text-[0.72rem] font-medium tracking-[0.18em] text-resin-light uppercase">
            Epoxy · Concrete · Restoration — Sydney &amp; NSW
          </span>

          <h1 className="mt-[18px] text-[clamp(3rem,8vw,6rem)] text-brand-white">
            Rough slab in.
            <br />
            <em className="text-resin-light not-italic">Sealed, coloured,</em>
            <br />
            flawless floor out.
          </h1>

          <p className="mt-[22px] max-w-[520px] text-[1.08rem] text-concrete-light">
            We grind back tired concrete, repair the cracks underneath, and finish it with a
            sprayed epoxy or colour-sealed topcoat that&apos;s built to take the traffic —
            driveways, garages, warehouses and showrooms alike.
          </p>

          <div className="mt-[38px] flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 rounded-sm bg-resin px-6 py-[15px] font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,background] duration-150 hover:-translate-y-px hover:bg-resin-dark"
            >
              Get a Free Quote
            </a>
            <a
              href="#process-detail"
              className="inline-flex items-center gap-2.5 rounded-sm border border-brand-white/40 px-6 py-[15px] font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,border-color] duration-150 hover:-translate-y-px hover:border-brand-white"
            >
              See the Process
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <b className="block font-display text-[1.9rem] text-brand-white">
                  {stat.value}
                </b>
                <span className="font-mono text-[0.68rem] tracking-[0.1em] text-concrete uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
