"use client";

import { useState } from "react";

const SERVICE_OPTIONS = [
  "Epoxy Spray Coating",
  "Colour Sealing",
  "Concrete Grinding",
  "Crack Repairs",
  "Pressure Washing",
  "Not sure yet",
];

const inputClasses =
  "w-full rounded-sm border border-brand-white/28 bg-transparent px-3.5 py-3.5 text-[0.95rem] text-brand-white outline-none placeholder:text-concrete-light/50 focus:border-resin-light";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-charcoal-2 py-16 text-brand-white sm:py-26">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[70px]">
        <div>
          <span className="font-mono text-[0.72rem] tracking-[0.18em] text-resin-light uppercase">
            Get In Touch
          </span>
          <h2 className="mt-3.5 text-[clamp(2.2rem,4.5vw,3rem)] text-brand-white">
            Let&apos;s look
            <br />
            at your slab.
          </h2>
          <p className="mt-4.5 max-w-[400px] text-concrete-light/85">
            Send through a few details and photos if you&apos;ve got them — we&apos;ll come back
            with availability and a ballpark price, then confirm on a free onsite visit.
          </p>
          <div className="mt-9 flex flex-col gap-4.5">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.68rem] tracking-[0.1em] text-resin-light uppercase">
                Phone
              </span>
              <span className="text-base text-brand-white">0412 286 532</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.68rem] tracking-[0.1em] text-resin-light uppercase">
                Email
              </span>
              <span className="text-base text-brand-white">sydneyconcretearmour@gmail.com</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-[0.68rem] tracking-[0.1em] text-resin-light uppercase">
                Service Area
              </span>
              <span className="text-base text-brand-white">Sydney &amp; surrounds, NSW</span>
            </div>
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="rounded-sm border border-resin-light/40 bg-brand-white/5 px-6 py-8">
              <p className="font-display text-2xl text-brand-white">Thanks — got it.</p>
              <p className="mt-2 text-[0.92rem] text-concrete-light">
                We&apos;ll come back to you shortly with availability and a ballpark price.
              </p>
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block font-mono text-[0.68rem] tracking-[0.1em] text-concrete-light uppercase"
                  >
                    Name
                  </label>
                  <input id="name" type="text" placeholder="Your name" required className={inputClasses} />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block font-mono text-[0.68rem] tracking-[0.1em] text-concrete-light uppercase"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="04xx xxx xxx"
                    required
                    className={inputClasses}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="suburb"
                  className="mb-1.5 block font-mono text-[0.68rem] tracking-[0.1em] text-concrete-light uppercase"
                >
                  Suburb
                </label>
                <input
                  id="suburb"
                  type="text"
                  placeholder="Where's the job?"
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="mb-1.5 block font-mono text-[0.68rem] tracking-[0.1em] text-concrete-light uppercase"
                >
                  Service needed
                </label>
                <select id="service" className={inputClasses}>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} className="text-charcoal">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="details"
                  className="mb-1.5 block font-mono text-[0.68rem] tracking-[0.1em] text-concrete-light uppercase"
                >
                  Job details
                </label>
                <textarea
                  id="details"
                  placeholder="Rough size of the area, current condition, timeframe..."
                  className={`${inputClasses} min-h-[90px] resize-y`}
                />
              </div>
              <button
                type="submit"
                className="mt-1.5 inline-flex w-fit items-center gap-2.5 rounded-sm bg-resin px-6 py-[15px] font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,background] duration-150 hover:-translate-y-px hover:bg-resin-dark"
              >
                Request a Quote
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
