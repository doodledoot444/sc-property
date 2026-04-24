import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6">
      <div className="flex items-center gap-3">
        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-[var(--color-line)] bg-[var(--color-paper)]">
          <Image src="/sc-logo.jpg" alt="Stay Cation logo" fill className="object-cover" sizes="44px" priority />
        </div>
        <div>
          <p className="font-serif text-2xl leading-none text-[var(--color-ink)]">Stay Cation</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Premium Properties</p>
        </div>
      </div>

      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-brand)] bg-[var(--color-paper)] px-4 py-2 text-sm font-semibold text-[var(--color-brand)] shadow-sm transition-all duration-200 ease-out hover:scale-105 hover:bg-[var(--color-brand)] hover:text-[var(--color-paper)] hover:shadow-md focus-visible:shadow-md"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M20 21a8 8 0 0 0-16 0" />
          <circle cx="12" cy="8" r="4" />
        </svg>
        Login
      </button>
    </header>
  );
}
