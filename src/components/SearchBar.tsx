"use client";

import { FormEvent, useEffect, useState } from "react";

type SearchBarProps = {
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
};

export function SearchBar({
  placeholder = "Search articles, topics...",
  onSearch,
  className = "",
}: SearchBarProps) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onSearch(value.trim());
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [value, onSearch]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} role="search" className={`w-full ${className}`}>
      <label htmlFor="property-search" className="sr-only">
        Search properties
      </label>
      <div className="relative h-11">
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" />
        </svg>

        <input
          id="property-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          className="h-11 w-full rounded-xl border border-zinc-300 bg-white px-4 pl-11 py-2 text-sm text-zinc-800 outline-none transition-all duration-200 ease-out placeholder:text-zinc-400 focus:border-zinc-900 focus:shadow-[0_0_0_3px_rgba(24,24,27,0.08)]"
        />
      </div>
    </form>
  );
}
