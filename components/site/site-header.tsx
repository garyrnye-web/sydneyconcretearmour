"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process-detail" },
  { label: "Colours", href: "#colours" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 py-[22px] transition-[background,padding,box-shadow] duration-[250ms] ease-out",
        solid && "bg-charcoal py-3.5 shadow-[0_2px_18px_rgba(0,0,0,0.25)]",
      )}
    >
      <div className="mx-auto flex max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <Link
          href="#"
          className="flex items-center gap-3"
          aria-label="Sydney Concrete Armour — home"
        >
          <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md bg-brand-white p-[5px]">
            <Image
              src="/logo.png"
              alt="Sydney Concrete Armour"
              width={42}
              height={42}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="hidden font-display text-base leading-[1.02] tracking-[0.02em] text-brand-white sm:inline-block">
            SYDNEY CONCRETE
            <br />
            <span className="text-[0.85em] tracking-[0.06em] text-resin-light">
              ARMOUR
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 font-mono text-xs tracking-[0.06em] text-concrete-light uppercase md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-resin-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[0.82rem] text-brand-white lg:block">
            0412 286 532
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-sm bg-resin px-6 py-3.5 font-mono text-xs font-medium tracking-[0.08em] text-brand-white uppercase transition-[transform,background] duration-150 hover:-translate-y-px hover:bg-resin-dark"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  );
}
