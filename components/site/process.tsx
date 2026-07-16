import { ArrowRight } from "lucide-react";
import { BeforeAfterSlider } from "./before-after-slider";

const STEPS = [
  {
    num: "01",
    title: "Wash & Assess",
    description:
      "Pressure wash to strip grime and oil, then inspect the slab for cracks and weak patches.",
  },
  {
    num: "02",
    title: "Grind Back",
    description:
      "Diamond grinding removes old coating and opens the surface so new product can key in.",
  },
  {
    num: "03",
    title: "Repair Cracks",
    description: "Inject and patch any cracks so they can't telegraph through the new finish.",
  },
  {
    num: "04",
    title: "Seal or Spray Coat",
    description:
      "Colour seal for a natural look, or spray a full epoxy system for heavy-duty protection.",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-charcoal py-16 text-brand-white sm:py-26">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-[70px]">
        <div>
          <span className="font-mono text-[0.72rem] tracking-[0.18em] text-resin-light uppercase">
            The Process
          </span>
          <h2 className="mt-3.5 text-[clamp(2.2rem,4.5vw,3rem)] text-brand-white">
            Four passes. One slab.
          </h2>
          <p className="mt-4.5 max-w-[460px] text-concrete-light">
            Drag the disc to see what&apos;s actually happening under a finished floor — every
            job runs through the same sequence before it gets its topcoat.
          </p>

          <div className="mt-11 flex flex-col">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex gap-5 border-t border-brand-white/14 py-5 last:border-b"
              >
                <span className="min-w-[38px] font-display text-2xl text-resin-light">
                  {step.num}
                </span>
                <div>
                  <h4 className="mb-1 font-sans text-[0.98rem] font-semibold text-brand-white">
                    {step.title}
                  </h4>
                  <p className="text-[0.86rem] text-concrete-light/80">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#process-detail"
            className="mt-9 inline-flex items-center gap-2.5 rounded-sm border border-brand-white/40 px-6 py-[15px] font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,border-color] duration-150 hover:-translate-y-px hover:border-brand-white"
          >
            Read the Full Breakdown
            <ArrowRight className="h-[15px] w-[15px]" />
          </a>
        </div>

        <BeforeAfterSlider />
      </div>
    </section>
  );
}
