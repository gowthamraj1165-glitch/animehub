/**
 * One-click download. Fetches the file as a blob so the browser saves it instead
 * of navigating. Needs CORS enabled on the bucket (see README); if the request
 * is blocked we fall back to opening the image in a new tab.
 */
export async function downloadImage(url: string, name: string): Promise<void> {
  const ext = url.split("?")[0].split(".").pop() || "jpg";
  const filename = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.${ext.length <= 4 ? ext : "jpg"}`;
  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) throw new Error(String(res.status));
    const href = URL.createObjectURL(await res.blob());
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

/** Tiny SVG shimmer used as next/image blur placeholder. */
export const blurPlaceholder = (w: number, h: number) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#1A1E3B"/></svg>`
  ).toString("base64")}`;
