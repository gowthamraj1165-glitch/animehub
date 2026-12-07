import { useEffect, useRef } from "react";

/** Calls `onEnter` whenever the returned ref's element approaches the viewport. */
export function useInView<T extends Element>(onEnter: () => void, rootMargin = "800px") {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && onEnter(),
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onEnter, rootMargin]);
  return ref;
}
