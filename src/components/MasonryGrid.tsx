"use client";

import { useMemo } from "react";
import type { Wallpaper } from "@/lib/types";
import { useColumns } from "@/hooks/useColumns";
import WallpaperCard from "./WallpaperCard";

interface Props {
  items: Wallpaper[];
  onOpen: (id: string) => void;
}

/**
 * Left-to-right masonry: each item goes into the currently shortest column,
 * so reading order follows the sort order (unlike CSS columns), and appending
 * more items never moves the ones already shown.
 */
export default function MasonryGrid({ items, onOpen }: Props) {
  const n = useColumns();

  const columns = useMemo(() => {
    const cols = Array.from({ length: n }, () => ({ h: 0, list: [] as { item: Wallpaper; i: number }[] }));
    items.forEach((item, i) => {
      const c = cols.reduce((a, b) => (b.h < a.h ? b : a));
      c.list.push({ item, i });
      c.h += item.height / item.width;
    });
    return cols;
  }, [items, n]);

  return (
    <div className="flex gap-3 sm:gap-4">
      {columns.map((col, ci) => (
        <div key={ci} className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-4">
          {col.list.map(({ item, i }) => (
            <WallpaperCard key={item.id} item={item} priority={i < 4} onOpen={() => onOpen(item.id)} />
          ))}
        </div>
      ))}
    </div>
  );
}
