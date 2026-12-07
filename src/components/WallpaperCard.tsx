"use client";

import Image from "next/image";
import { useState } from "react";
import type { Wallpaper } from "@/lib/types";
import { blurPlaceholder } from "@/lib/download";
import DownloadButton from "./DownloadButton";

interface Props {
  item: Wallpaper;
  priority?: boolean;
  onOpen: () => void;
}

export default function WallpaperCard({ item, priority = false, onOpen }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <figure
      className="group relative overflow-hidden rounded-xl bg-panel"
      style={{ aspectRatio: `${item.width} / ${item.height}` }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${item.title}`}
        className="absolute inset-0 block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-mist"
      >
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="(min-width:1536px) 20vw, (min-width:1280px) 25vw, (min-width:900px) 33vw, (min-width:560px) 50vw, 100vw"
          quality={80}
          priority={priority}
          placeholder="blur"
          blurDataURL={blurPlaceholder(item.width, item.height)}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04] ${
            loaded ? "opacity-100 blur-0" : "opacity-0 blur-lg"
          }`}
        />
      </button>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-void/80 to-transparent p-4 pt-16 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
        <div className="min-w-0 translate-y-1 transition duration-500 group-hover:translate-y-0">
          <p className="truncate text-sm font-medium">{item.title}</p>
          <p className="text-xs text-dim">
            {item.category} · {item.width}×{item.height}
          </p>
        </div>
        <DownloadButton item={item} className="pointer-events-auto shrink-0" />
      </figcaption>
    </figure>
  );
}
