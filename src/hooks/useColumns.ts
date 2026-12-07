import { useEffect, useState } from "react";

const count = (w: number) => (w >= 1536 ? 5 : w >= 1280 ? 4 : w >= 900 ? 3 : w >= 560 ? 2 : 1);

/** Number of masonry columns for the current viewport width. */
export function useColumns(): number {
  const [n, setN] = useState(3);
  useEffect(() => {
    const update = () => setN(count(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return n;
}
