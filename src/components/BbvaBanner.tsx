import bbvaLogo from "@/assets/bbva-logo-white.svg.asset.json";

export function BbvaBanner({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Paga en cuotas sin intereses con BBVA"
      className={`relative w-full overflow-hidden bg-bbva-gradient text-bbva-foreground ${className}`}
    >
      {/* Diagonal light accent (right edge) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-bbva-accent"
        style={{ clipPath: "polygon(70% 0, 100% 0, 100% 100%, 20% 100%)" }}
      />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-4 sm:gap-5 sm:px-6 md:gap-8 md:py-6 lg:px-10">
        {/* Card icon */}
        <svg
          aria-hidden
          viewBox="0 0 64 52"
          className="h-8 w-10 shrink-0 sm:h-12 sm:w-14 md:h-16 md:w-20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="6" y="14" width="50" height="32" rx="4" transform="rotate(-16 31 30)" />
          <path d="M8 18 L54 5" transform="translate(0 2)" />
          <path d="M40 30c1.2 1.5 1.2 3.5 0 5M44 28c2.4 3 2.4 6.5 0 9M48 26c3.4 4.2 3.4 9 0 13" />
        </svg>

        <span aria-hidden className="h-10 w-px shrink-0 bg-bbva-foreground/60 sm:h-14 md:h-20" />

        <div className="flex min-w-0 flex-col items-start leading-none">
          <span className="font-display text-sm font-medium sm:text-2xl md:text-4xl">Paga en</span>
          <span className="mt-1 whitespace-nowrap rounded-full bg-bbva-pill px-3 py-1 font-display text-base font-extrabold tracking-tight sm:px-5 sm:text-3xl md:mt-1.5 md:px-7 md:py-1.5 md:text-5xl">
            cuotas sin intereses
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-5">
          <span className="font-display text-sm font-medium sm:text-2xl md:text-4xl">con</span>
          <img
            src={bbvaLogo.url}
            alt="BBVA"
            width={354}
            height={106}
            loading="eager"
            decoding="async"
            className="h-5 w-auto sm:h-9 md:h-14"
          />
        </div>
      </div>
    </aside>
  );
}
