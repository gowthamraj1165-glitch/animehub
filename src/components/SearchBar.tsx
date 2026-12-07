"use client";

import { useEffect, useRef } from "react";
import { Close, Search } from "./Icons";

interface Props {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  const ref = useRef<HTMLInputElement>(null);

  // "/" or Cmd/Ctrl+K focuses search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea/i.test((e.target as HTMLElement).tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="group relative w-full sm:w-64 sm:transition-[width] sm:duration-500 sm:ease-[cubic-bezier(.2,.7,.2,1)] sm:focus-within:w-96">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim transition-colors group-focus-within:text-mist" />
      <input
        ref={ref}
        type="text"
        inputMode="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && (onChange(""), ref.current?.blur())}
        placeholder="Search title or tag"
        aria-label="Search wallpapers"
        className="h-10 w-full rounded-full border border-line bg-panel pl-10 pr-10 text-sm text-mist outline-none transition-colors placeholder:text-dim hover:border-dim/40 focus:border-mist/60"
      />
      {value ? (
        <button
          onClick={() => { onChange(""); ref.current?.focus(); }}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-dim transition hover:bg-line hover:text-mist"
        >
          <Close className="h-4 w-4" />
        </button>
      ) : (
        <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 text-xs text-dim transition-opacity group-focus-within:opacity-0 sm:block">
          /
        </kbd>
      )}
    </div>
  );
}
