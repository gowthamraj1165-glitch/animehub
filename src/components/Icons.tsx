const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const ArrowDown = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" /></svg>
);
export const Check = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Spinner = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p} className={`animate-spin ${p.className ?? ""}`}><path d="M12 3a9 9 0 1 0 9 9" /></svg>
);
export const Close = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Chevron = ({ dir, ...p }: React.SVGProps<SVGSVGElement> & { dir: "left" | "right" }) => (
  <svg {...base} {...p}><path d={dir === "left" ? "m15 5-7 7 7 7" : "m9 5 7 7-7 7"} /></svg>
);
export const Search = (p: React.SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></svg>
);
