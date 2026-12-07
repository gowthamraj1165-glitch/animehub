"use client";

import { useEffect, useRef, useState } from "react";
import type { Wallpaper } from "@/lib/types";
import { downloadImage } from "@/lib/download";
import { ArrowDown, Check, Spinner } from "./Icons";

type State = "idle" | "busy" | "done";

interface Props {
  item: Wallpaper;
  variant?: "icon" | "full";
  /** Also trigger on the "D" key (used inside the lightbox). */
  hotkey?: boolean;
  className?: string;
}

export default function DownloadButton({ item, variant = "icon", hotkey = false, className = "" }: Props) {
  const [state, setState] = useState<State>("idle");
  const busy = useRef(false);

  const run = async () => {
    if (busy.current) return;
    busy.current = true;
    setState("busy");
    await downloadImage(item.src, item.title);
    setState("done");
    busy.current = false;
    setTimeout(() => setState("idle"), 1800);
  };

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "d" && !e.metaKey && !e.ctrlKey && !e.altKey) run();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hotkey, item.id]);

  const icon = (
    <span className="relative grid h-5 w-5 place-items-center">
      {(["idle", "busy", "done"] as const).map((s) => (
        <span
          key={s}
          className={`absolute inset-0 transition duration-300 ${
            state === s ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          {s === "idle" ? <ArrowDown className="h-5 w-5" /> : s === "busy" ? <Spinner className="h-5 w-5" /> : <Check className="h-5 w-5" />}
        </span>
      ))}
    </span>
  );

  const label = state === "busy" ? "Saving" : state === "done" ? "Saved" : "Download original";

  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); run(); }}
      aria-label={`Download ${item.title}`}
      className={
        variant === "icon"
          ? `grid h-10 w-10 place-items-center rounded-full bg-void/60 text-mist backdrop-blur-md transition duration-300 hover:bg-mist hover:text-void focus-visible:outline focus-visible:outline-2 focus-visible:outline-mist ${className}`
          : `flex items-center gap-3 rounded-full bg-mist py-3 pl-5 pr-6 text-sm font-medium text-void transition duration-300 hover:bg-white active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mist ${className}`
      }
    >
      {icon}
      {variant === "full" && <span>{label}</span>}
    </button>
  );
}
