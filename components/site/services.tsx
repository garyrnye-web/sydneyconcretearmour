import { Disc, Grid2x2, PaintRoller, SprayCan, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  num: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

const SERVICES: Service[] = [
  {
    num: "01",
    icon: PaintRoller,
    title: "Epoxy Spray Coating",
    description:
      "Sprayed epoxy build-up for garages, warehouses and workshops — chemical and abrasion resistant.",
  },
  {
    num: "02",
    icon: Grid2x2,
    title: "Colour Sealing",
    description:
      "Penetrating colour sealers that bring tone back into exposed aggregate, pavers and plain concrete.",
  },
  {
    num: "03",
    icon: Disc,
    title: "Concrete Grinding",
    description:
      "Diamond grinding to strip coatings, level high spots and open the surface for a new finish.",
  },
  {
    num: "04",
    icon: Zap,
    title: "Crack Repairs",
    description:
      "Structural crack injection and patching before sealing, so damage doesn't telegraph back through.",
  },
  {
    num: "05",
    icon: SprayCan,
    title: "Pressure Washing",
    description:
      "High-pressure clean for driveways, paths and pre-coating prep — strips grime, oil and moss.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-26">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(2.4rem,5vw,3.4rem)]">
            What we do
            <br />
            to a slab.
          </h2>
          <p className="max-w-[360px] text-charcoal-2/75">
            Five trades, one crew — from stripping back old concrete to the final glossy coat.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {SERVICES.map((service) => (
            <div
              key={service.num}
              className="group bg-paper p-8 transition-colors hover:bg-brand-white"
            >
              <span className="font-mono text-[0.7rem] tracking-[0.08em] text-resin-dark">
                {service.num}
              </span>
              <service.icon className="my-[22px] h-[38px] w-[38px] stroke-[1.5] text-charcoal" />
              <h3 className="mb-2 font-sans text-[1.05rem] font-semibold tracking-normal">
                {service.title}
              </h3>
              <p className="text-[0.9rem] text-charcoal-2/75">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
