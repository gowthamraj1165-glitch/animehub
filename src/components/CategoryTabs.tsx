"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

interface Props {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}

export default function CategoryTabs({ categories, active, onChange }: Props) {
  const tabs = ["All", ...categories];
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [bar, setBar] = useState({ x: 0, w: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[active];
      if (el) setBar({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, categories]);

  useEffect(() => {
    refs.current[active]?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  return (
    <div
      role="tablist"
      aria-label="Categories"
      className="relative -mx-5 flex gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0"
    >
      {tabs.map((c) => (
        <button
          key={c}
          ref={(el) => { refs.current[c] = el; }}
          role="tab"
          aria-selected={c === active}
          onClick={() => onChange(c)}
          className={`shrink-0 py-3 text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist ${
            c === active ? "text-mist" : "text-dim hover:text-mist"
          }`}
        >
          {c}
        </button>
      ))}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px bg-mist transition-[transform,width] duration-500 ease-[cubic-bezier(.2,.7,.2,1)]"
        style={{ transform: `translateX(${bar.x}px)`, width: bar.w }}
      />
    </div>
  );
}
