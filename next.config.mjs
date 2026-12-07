/** Allow next/image to optimise images from your bucket/CDN host. */
const cdn = process.env.NEXT_PUBLIC_CDN_URL;
const cdnHost = cdn ? new URL(cdn).hostname : null;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      ...(cdnHost ? [{ protocol: "https", hostname: cdnHost }] : []),
      { protocol: "https", hostname: "picsum.photos" }, // demo data only
    ],
  },
};

export default nextConfig;
