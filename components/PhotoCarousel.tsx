"use client";

import { useState } from "react";
import Image from "next/image";

export default function PhotoCarousel({
  photos,
  alt,
}: {
  photos: string[];
  alt: string;
}) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === photos.length - 1 ? 0 : i + 1));

  return (
    <div className="relative w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-gold/30 shadow-xl shadow-black/50 sm:aspect-video">
        {photos.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${alt} ${i + 1}`}
            fill
            className={`object-cover transition-opacity duration-500 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ))}

        <button
          aria-label="Foto anterior"
          onClick={prev}
          className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-gold backdrop-blur transition-colors hover:bg-black/70"
        >
          ‹
        </button>
        <button
          aria-label="Próxima foto"
          onClick={next}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-gold backdrop-blur transition-colors hover:bg-black/70"
        >
          ›
        </button>

        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {photos.map((_, i) => (
            <button
              key={i}
              aria-label={`Ir para foto ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                i === index ? "w-4 bg-gold" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
