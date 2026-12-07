export interface Wallpaper {
  id: string;
  title: string;
  category: string;
  tags: string[];
  src: string;
  width: number;
  height: number;
}

/** Shape of each entry in <bucket>/manifest.json */
export interface ManifestItem {
  id: string;
  title: string;
  category: string;
  tags?: string[];
  file: string; // path relative to the bucket base URL
  width: number;
  height: number;
}
