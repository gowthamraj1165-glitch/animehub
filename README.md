# Hanabi Walls – Anime wallpaper gallery

Next.js 14 (App Router) · TypeScript · Tailwind CSS. Deploys to Vercel with zero config.

## Run locally
```bash
npm install
cp .env.example .env.local   # optional: runs on demo data without it
npm run dev
```

## Connect your bucket (S3 / R2 / GCS / Backblaze)
1. Upload images and a `manifest.json` to a public bucket or CDN:
```json
[
  { "id": "1", "title": "Rainy Shrine", "category": "Landscape",
    "tags": ["rain", "shrine"], "file": "landscape/rainy-shrine.jpg",
    "width": 3840, "height": 2160 }
]
```
2. Set `NEXT_PUBLIC_CDN_URL` (locally in `.env.local`, on Vercel under Project Settings → Environment Variables).
3. Enable CORS on the bucket so one-click download works:
```json
[{ "AllowedOrigins": ["https://your-domain.com", "http://localhost:3000"],
   "AllowedMethods": ["GET"], "AllowedHeaders": ["*"], "MaxAgeSeconds": 86400 }]
```
Without CORS, Download falls back to opening the image in a new tab.

## Deploy
Push to Git, import the repo in Vercel, add the env var, deploy. The manifest is re-fetched every 5 minutes (`revalidate = 300`).

## Scaling note
The manifest is loaded in full and filtered client-side, which is comfortable up to a few thousand images. Beyond that, move search to an API route.

## Keyboard shortcuts
| Key | Action |
| --- | --- |
| `/` or `Cmd/Ctrl + K` | Focus search (`Esc` clears it) |
| `←` `→` | Previous / next wallpaper in the viewer (swipe on touch) |
| `D` | Download the open wallpaper |
| `Esc` | Close the viewer |
