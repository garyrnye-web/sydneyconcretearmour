type StepDetail = {
  num: string;
  tag: string;
  title: string;
  lead: string;
  involved: string[];
  whyItMatters: string[];
  note: { bold: string; rest: string };
};

const STEP_DETAILS: StepDetail[] = [
  {
    num: "01",
    tag: "Stage One",
    title: "Wash & Assess",
    lead: "Every job starts with a full pressure wash of the slab to strip back built-up grime, oil stains, moss and loose debris. It's not just cosmetic — a clean surface is the only way to properly see what's actually going on underneath. Once it's dry, we walk the entire area and check for cracking, spalling, uneven patches, moisture issues and any old coating that's failing.",
    involved: [
      "High-pressure wash of the full area",
      "Removal of oil, grease, moss and loose material",
      "Inspection for cracks, spalling and level issues",
      "Moisture and surface condition check",
      "On-site scope confirmed before work starts",
    ],
    whyItMatters: [
      "Reveals problems hidden under dirt or old coating",
      "Sets the real scope, so quotes don't shift later",
      "Gives every next step a clean surface to work from",
    ],
    note: {
      bold: "Skip this and you're gambling.",
      rest: " Grinding or sealing over a slab that hasn't been properly assessed just buries problems that resurface later — usually right through the new finish.",
    },
  },
  {
    num: "02",
    tag: "Stage Two",
    title: "Grind Back",
    lead: "With the slab clean, we bring in diamond grinding equipment to strip back the top layer — whether that's an old failing coating, glue residue, paint, or just the weathered surface of the concrete itself. Grinding opens up the pores of the concrete so that whatever goes down next, sealer or epoxy, actually bonds instead of sitting on top and lifting later. It's also when we level out high spots and rough patches.",
    involved: [
      "Diamond grinding across the full surface",
      "Stripping old coatings, glue, paint or laitance",
      "Levelling high spots and uneven patches",
      "Dust extraction throughout",
      "Creating the right surface profile for bonding",
    ],
    whyItMatters: [
      "Most coating failures come down to bad bonding",
      "A properly profiled surface holds product for years, not months",
      "Levels the base so the final finish reads flat",
    ],
    note: {
      bold: "Grinding is what everything else holds onto.",
      rest: " A great topcoat over a poorly ground slab will still peel — the bond starts here, not at the sealer.",
    },
  },
  {
    num: "03",
    tag: "Stage Three",
    title: "Repair Cracks",
    lead: "Every crack, chip or hollow spot gets addressed before any sealer or coating goes near it. Depending on the type and depth of the damage, we'll route and inject cracks with a flexible repair compound, or patch spalled sections with a bonding repair mortar so they cure flush with the surrounding slab. Repairs are left to fully cure before we move on to the next stage.",
    involved: [
      "Routing and cleaning out cracks",
      "Flexible injection for structural cracks",
      "Patching spalled or hollow sections",
      "Feather-edging repairs flush with the slab",
      "Full cure time before the topcoat goes on",
    ],
    whyItMatters: [
      "An unrepaired crack will telegraph straight back through a fresh coat",
      "Flush repairs mean no visible ridges in the final finish",
      "Rushing the cure is one of the top causes of early cracking",
    ],
    note: {
      bold: "This is where most DIY jobs fall over.",
      rest: " A crack that isn't properly repaired reappears within a year — usually faster, since it's now under a coating that's also moving.",
    },
  },
  {
    num: "04",
    tag: "Stage Four",
    title: "Seal or Spray Coat",
    lead: "The final stage is where the floor gets its finish, and which product we use depends on what the space needs. For driveways, pavers and areas where you want the natural concrete look to come through, we apply a penetrating colour sealer that soaks into the slab rather than sitting on top of it. For garages, workshops and warehouse floors that need heavy-duty protection, we spray a full epoxy system in even, controlled passes for a smooth, durable finish.",
    involved: [
      "Colour sealing or epoxy spray coating, matched to the space",
      "Even, controlled application across the full area",
      "Detail work around drains, walls and fixtures",
      "Controlled cure time before the area is used again",
      "Final walk-through and quality check",
    ],
    whyItMatters: [
      "This layer takes the daily traffic — everything before it decides how long it lasts",
      "The right product for the right space avoids premature wear",
      "Proper cure time is what stops early scuffing and tyre marks",
    ],
    note: {
      bold: "The finish is only as good as the three stages before it.",
      rest: " A great topcoat can't make up for a slab that wasn't properly washed, ground and repaired first.",
    },
  },
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-[18px] text-[0.92rem] text-charcoal-2/85 before:absolute before:top-2 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-resin"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProcessDetail() {
  return (
    <section id="process-detail" className="bg-paper">
      <div className="mx-auto max-w-[1180px] px-5 pt-20 sm:px-8">
        <span className="font-mono text-[0.72rem] tracking-[0.18em] text-resin-dark uppercase">
          The Full Breakdown
        </span>
        <h2 className="mt-3.5 max-w-[640px] text-[clamp(2.2rem,4.5vw,3rem)]">
          Every slab goes through four passes.
        </h2>
        <p className="mt-4.5 max-w-[560px] text-charcoal-2/78">
          Wash, grind, repair, then seal or coat. Here&apos;s exactly what happens at each stage,
          and why we don&apos;t skip any of them.
        </p>
      </div>

      {STEP_DETAILS.map((step, i) => (
        <div
          key={step.num}
          className={`border-b border-line py-20 ${i % 2 === 1 ? "bg-brand-white" : ""}`}
        >
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="font-display text-[5.5rem] leading-[0.85] text-resin">
                {step.num}
              </span>
              <h2 className="mt-1.5 text-[clamp(2rem,4vw,2.7rem)]">{step.title}</h2>
              <span className="mt-4.5 inline-block rounded-sm bg-resin/12 px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.1em] text-resin-dark uppercase">
                {step.tag}
              </span>
            </div>
            <div>
              <p className="max-w-[560px] text-[1.05rem] text-charcoal-2">{step.lead}</p>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3.5 font-sans text-[0.85rem] font-semibold tracking-[0.05em] text-charcoal uppercase">
                    What&apos;s Involved
                  </h4>
                  <BulletList items={step.involved} />
                </div>
                <div>
                  <h4 className="mb-3.5 font-sans text-[0.85rem] font-semibold tracking-[0.05em] text-charcoal uppercase">
                    Why It Matters
                  </h4>
                  <BulletList items={step.whyItMatters} />
                </div>
              </div>
              <div className="mt-7 border-l-[3px] border-resin bg-paper px-5 py-4.5 text-[0.9rem] text-charcoal-2">
                <b className="font-semibold text-charcoal">{step.note.bold}</b>
                {step.note.rest}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="bg-charcoal-2 py-20 text-center">
        <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
          <h2 className="text-[clamp(2rem,4.5vw,2.8rem)] text-brand-white">
            Got a slab that needs this?
          </h2>
          <p className="mx-auto mt-4.5 mb-7.5 max-w-[460px] text-concrete-light">
            Send through a few details and we&apos;ll come back with availability and a ballpark
            price, then confirm everything on a free onsite visit.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-sm bg-resin px-6 py-[15px] font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,background] duration-150 hover:-translate-y-px hover:bg-resin-dark"
          >
            Get a Free Quote
          </a>
        </div>
      </div>
    </section>
  );
}
