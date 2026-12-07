import Gallery from "@/components/Gallery";
import { getWallpapers } from "@/lib/data";

export const revalidate = 300;

export default async function Home() {
  const items = await getWallpapers();

  return (
    <main>
      <Gallery items={items}>
        <header className="mx-auto max-w-[1760px] px-5 pb-14 pt-8 sm:px-10 sm:pb-20">
          <p className="animate-rise font-serif text-2xl tracking-tight">Hanabi</p>
          <h1 className="mt-20 max-w-4xl animate-rise font-serif text-5xl leading-[1.02] tracking-tight [animation-delay:120ms] sm:mt-32 sm:text-7xl lg:text-8xl">
            Art for the screen <span className="italic text-dim">you open first.</span>
          </h1>
          <p className="mt-6 max-w-md animate-rise text-base leading-relaxed text-dim [animation-delay:240ms]">
            Anime wallpapers in original resolution. Open one, press D, keep it.
          </p>
        </header>
      </Gallery>
      <footer className="border-t border-line px-5 py-8 text-sm text-dim sm:px-10">
        All artwork belongs to its respective creators.
      </footer>
    </main>
  );
}
