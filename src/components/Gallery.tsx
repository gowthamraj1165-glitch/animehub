"use client";

import { useCallback, useMemo, useState } from "react";
import type { Wallpaper } from "@/lib/types";
import { useDebounce } from "@/hooks/useDebounce";
import { useInView } from "@/hooks/useInView";
import SearchBar from "./SearchBar";
import CategoryTabs from "./CategoryTabs";
import MasonryGrid from "./MasonryGrid";
import Lightbox from "./Lightbox";

const PAGE_SIZE = 20;

interface Props {
  items: Wallpaper[];
  /** Rendered above the sticky toolbar (hero). */
  children?: React.ReactNode;
}

export default function Gallery({ items, children }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState<string | null>(null);
  const q = useDebounce(query.trim().toLowerCase());

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))).sort(), [items]);

  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (category === "All" || i.category === category) &&
          (!q || `${i.title} ${i.category} ${i.tags.join(" ")}`.toLowerCase().includes(q))
      ),
    [items, category, q]
  );

  const loadMore = useCallback(() => setVisible((v) => v + PAGE_SIZE), []);
  const sentinel = useInView<HTMLDivElement>(loadMore, "1200px");

  const openIndex = openId ? filtered.findIndex((i) => i.id === openId) : -1;
  const closeLightbox = useCallback(() => setOpenId(null), []);
  const navigate = useCallback((i: number) => setOpenId(filtered[i]?.id ?? null), [filtered]);

  const clear = () => { setQuery(""); setCategory("All"); setVisible(PAGE_SIZE); };

  return (
    <>
      {children}

      <div className="sticky top-0 z-30 border-b border-line bg-void/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1760px] flex-col-reverse gap-1 px-5 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10 sm:pt-0">
          <CategoryTabs
            categories={categories}
            active={category}
            onChange={(c) => { setCategory(c); setVisible(PAGE_SIZE); }}
          />
          <SearchBar value={query} onChange={(v) => { setQuery(v); setVisible(PAGE_SIZE); }} />
        </div>
      </div>

      <section className="mx-auto max-w-[1760px] px-5 pb-24 pt-6 sm:px-10">
        <p className="mb-5 text-sm text-dim" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "wallpaper" : "wallpapers"}
        </p>

        {filtered.length === 0 ? (
          <div className="py-28">
            <p className="font-serif text-4xl">Nothing for “{query || category}”.</p>
            <p className="mt-3 text-dim">Try a shorter word, or start again from every category.</p>
            <button
              onClick={clear}
              className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-mist"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <MasonryGrid items={filtered.slice(0, visible)} onOpen={setOpenId} />
        )}

        {visible < filtered.length && <div ref={sentinel} className="h-10" aria-hidden />}
      </section>

      {openIndex >= 0 && (
        <Lightbox items={filtered} index={openIndex} onClose={closeLightbox} onNavigate={navigate} />
      )}
    </>
  );
}
