"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Wallpaper } from "@/lib/types";
import { blurPlaceholder } from "@/lib/download";
import DownloadButton from "./DownloadButton";
import { Chevron, Close } from "./Icons";

interface Props {
  items: Wallpaper[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const SIZES = "100vw";

export default function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      const n = index + d;
      if (n >= 0 && n < items.length) onNavigate(n);
    },
    [index, items.length, onNavigate]
  );

  // Lock scroll, move focus in, and restore it on close.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      prev?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const neighbours = [items[index - 1], items[index + 1]].filter(Boolean) as Wallpaper[];
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();
  const arrow =
    "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full text-dim transition hover:bg-panel hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-mist sm:grid";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 z-50 flex animate-fade flex-col bg-void/95 backdrop-blur-2xl"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-sm tabular-nums text-dim">
          {index + 1} / {items.length}
        </p>
        <button
          ref={closeRef}
          onClick={(e) => { stop(e); onClose(); }}
          aria-label="Close"
          className="grid h-10 w-10 place-items-center rounded-full text-dim transition hover:bg-panel hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-mist"
        >
          <Close className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        {index > 0 && (
          <button onClick={(e) => { stop(e); go(-1); }} aria-label="Previous wallpaper" className={`${arrow} left-4`}>
            <Chevron dir="left" className="h-6 w-6" />
          </button>
        )}
        <Image
          key={item.id}
          src={item.src}
          alt={item.title}
          width={item.width}
          height={item.height}
          sizes={SIZES}
          quality={90}
          priority
          placeholder="blur"
          blurDataURL={blurPlaceholder(item.width, item.height)}
          onClick={stop}
          className="h-auto max-h-[calc(100dvh-15rem)] w-auto max-w-full animate-pop rounded-lg object-contain shadow-2xl shadow-black/60"
        />
        {index < items.length - 1 && (
          <button onClick={(e) => { stop(e); go(1); }} aria-label="Next wallpaper" className={`${arrow} right-4`}>
            <Chevron dir="right" className="h-6 w-6" />
          </button>
        )}
      </div>

      <div
        onClick={stop}
        className="flex flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center sm:px-8"
      >
        <div className="min-w-0">
          <h2 className="truncate font-serif text-3xl leading-none">{item.title}</h2>
          <p className="mt-2 text-sm text-dim">
            {item.category} · {item.width}×{item.height}
            {item.tags.length > 0 && ` · ${item.tags.join(", ")}`}
          </p>
        </div>
        <DownloadButton item={item} variant="full" hotkey />
      </div>

      {/* Warm the cache for adjacent wallpapers so arrow navigation feels instant. */}
      <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        {neighbours.map((n) => (
          <Image key={n.id} src={n.src} alt="" width={n.width} height={n.height} sizes={SIZES} quality={90} loading="eager" />
        ))}
      </div>
    </div>
  );
}
