import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="bg-charcoal py-9 text-concrete">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3.5 px-5 font-mono text-[0.72rem] tracking-[0.05em] sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-md bg-brand-white p-[3px]">
            <Image
              src="/logo.png"
              alt=""
              width={26}
              height={26}
              className="h-full w-full object-contain"
            />
          </span>
          <span>© {new Date().getFullYear()} Sydney Concrete Armour Pty Ltd</span>
        </div>
        <span>Sydney, NSW</span>
      </div>
    </footer>
  );
}
