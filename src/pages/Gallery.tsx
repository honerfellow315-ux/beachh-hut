import galleryPool from "@/assets/gallery-pool.jpg";
import galleryBeach from "@/assets/gallery-beach.jpg";
import galleryDining from "@/assets/gallery-dining.jpg";
import gallerySpa from "@/assets/gallery-spa.jpg";
import galleryLobby from "@/assets/gallery-lobby.jpg";
import galleryYoga from "@/assets/gallery-yoga.jpg";
import oceanSuite from "@/assets/room-ocean-suite.jpg";
import beachVilla from "@/assets/room-beach-villa.jpg";
import overwater from "@/assets/room-overwater.jpg";
import penthouse from "@/assets/room-penthouse.jpg";
import { useState } from "react";
import { X } from "lucide-react";

interface Item { src: string; caption: string; tall?: boolean; }

const items: Item[] = [
  { src: galleryBeach, caption: "Private Beach", tall: true },
  { src: galleryPool, caption: "Infinity Pool" },
  { src: oceanSuite, caption: "Ocean View Suite" },
  { src: galleryDining, caption: "Beachside Dining", tall: true },
  { src: gallerySpa, caption: "Ocean Spa" },
  { src: beachVilla, caption: "Private Beach Villa" },
  { src: galleryLobby, caption: "Lobby" },
  { src: overwater, caption: "Overwater Bungalow", tall: true },
  { src: galleryYoga, caption: "Sunrise Yoga" },
  { src: penthouse, caption: "Skyline Penthouse" },
];

export default function Gallery() {
  const [active, setActive] = useState<Item | null>(null);
  return (
    <>
      <section className="pt-36 pb-12 bg-sand">
        <div className="container-luxe text-center max-w-3xl">
          <p className="eyebrow">Gallery</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-foreground leading-tight">Light, water, and quiet hours.</h1>
          <p className="mt-6 text-muted-foreground">A slow scroll through the textures of life at Beach Hut.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-luxe">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {items.map((it, i) => (
              <button key={i} onClick={() => setActive(it)} className="block w-full break-inside-avoid image-hover rounded-2xl overflow-hidden shadow-soft group relative text-left">
                <img src={it.src} alt={it.caption} loading="lazy" className={`w-full object-cover ${it.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-deep/85 via-deep/30 to-transparent text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-display text-lg">{it.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div onClick={() => setActive(null)} className="fixed inset-0 z-[60] bg-deep/95 backdrop-blur-sm flex items-center justify-center p-4">
          <button onClick={() => setActive(null)} className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-primary-foreground hover:bg-gold hover:text-deep transition-colors" aria-label="Close">
            <X size={18} />
          </button>
          <figure className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.caption} className="w-full max-h-[80vh] object-contain rounded-2xl" />
            <figcaption className="mt-4 text-center font-display text-xl text-primary-foreground">{active.caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
