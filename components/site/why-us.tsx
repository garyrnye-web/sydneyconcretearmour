const REASONS = [
  {
    eyebrow: "Prep First",
    title: "We don't coat over problems",
    description:
      "Every job starts with a wash and inspection — cracks get repaired before anything gets sealed on top.",
  },
  {
    eyebrow: "Onsite Quotes",
    title: "Fixed price before we start",
    description:
      "We walk the slab with you, measure up and price the job on the spot — no surprises on invoice day.",
  },
  {
    eyebrow: "Built For Traffic",
    title: "Finishes rated for real use",
    description:
      "Driveways, garages and warehouse floors — we match the coating system to what's actually going to drive over it.",
  },
];

export function WhyUs() {
  return (
    <section className="py-16 sm:py-26">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-0.5 border border-line bg-line md:grid-cols-3">
          {REASONS.map((reason) => (
            <div key={reason.title} className="bg-brand-white px-7.5 py-9.5">
              <span className="mb-3.5 block font-mono text-[0.72rem] tracking-[0.18em] text-resin-dark uppercase">
                {reason.eyebrow}
              </span>
              <h3 className="mb-2.5 font-sans text-[1.15rem] font-semibold tracking-normal">
                {reason.title}
              </h3>
              <p className="text-[0.92rem] text-charcoal-2/78">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
