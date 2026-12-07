import type { ManifestItem, Wallpaper } from "./types";

const CATEGORIES = ["Landscape", "Cyberpunk", "Characters", "Minimal", "Night City"];

// Demo data so the app runs before you connect a bucket.
const demo: Wallpaper[] = Array.from({ length: 36 }, (_, i) => {
  const portrait = i % 3 === 1;
  const width = portrait ? 1080 : 1920;
  const height = portrait ? 1620 : 1080;
  const category = CATEGORIES[i % CATEGORIES.length];
  return {
    id: `demo-${i + 1}`,
    title: `${category} study ${i + 1}`,
    category,
    tags: [category.toLowerCase(), i % 2 ? "dusk" : "dawn"],
    src: `https://picsum.photos/seed/anime${i + 1}/${width}/${height}`,
    width,
    height,
  };
});

/** Server-side fetch of manifest.json from the bucket, cached for 5 minutes (ISR). */
export async function getWallpapers(): Promise<Wallpaper[]> {
  const base = process.env.NEXT_PUBLIC_CDN_URL?.replace(/\/$/, "");
  if (!base) return demo;

  try {
    const res = await fetch(`${base}/manifest.json`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`Manifest request failed: ${res.status}`);
    const items = (await res.json()) as ManifestItem[];
    return items.map((m) => ({
      id: m.id,
      title: m.title,
      category: m.category,
      tags: m.tags ?? [],
      src: `${base}/${m.file.replace(/^\//, "")}`,
      width: m.width,
      height: m.height,
    }));
  } catch (err) {
    console.error("[getWallpapers]", err);
    return demo;
  }
}
