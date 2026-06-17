"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { CABELOS_PHOTOS, UNHAS_PHOTOS } from "@/lib/data";

export default function Galeria() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="galeria" className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            kicker="Nosso trabalho"
            title="Galeria"
            subtitle="Resultados reais do nosso salão"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <GalleryBlock
              title="Cabelos"
              video="/videos/cabelos.mp4"
              photos={CABELOS_PHOTOS}
              onSelect={setLightbox}
              reverse={false}
              duration={50}
            />
          </Reveal>
          <Reveal>
            <GalleryBlock
              title="Unhas"
              video="/videos/unhas.mp4"
              photos={UNHAS_PHOTOS}
              onSelect={setLightbox}
              reverse
              duration={35}
            />
          </Reveal>
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label="Fechar"
            className="absolute right-5 top-5 text-3xl text-white/80 transition-colors hover:text-gold"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
          <div className="relative h-[80vh] w-full max-w-2xl">
            <Image src={lightbox} alt="" fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </section>
  );
}

function GalleryBlock({
  title,
  video,
  photos,
  onSelect,
  reverse,
  duration,
}: {
  title: string;
  video: string;
  photos: string[];
  onSelect: (src: string) => void;
  reverse: boolean;
  duration: number;
}) {
  const doubled = [...photos, ...photos];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gold/20 p-4 sm:p-6">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={video}
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10">
        <h3 className="mb-4 font-serif text-2xl font-semibold text-gold">
          {title}
        </h3>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black to-transparent" />

          <div
            className={`flex w-max gap-3 py-1 ${reverse ? "animate-scroll-reverse" : "animate-scroll"}`}
            style={{ animationDuration: `${duration}s` }}
          >
            {doubled.map((src, i) => (
              <button
                key={`${src}-${i}`}
                onClick={() => onSelect(src)}
                className="relative h-44 w-36 flex-shrink-0 overflow-hidden rounded-lg border border-gold/30 shadow-lg shadow-black/40 transition-transform hover:scale-105 sm:h-56 sm:w-44"
              >
                <Image
                  src={src}
                  alt={`${title} ${i + 1}`}
                  fill
                  className="object-cover object-top"
                  sizes="180px"
                />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-center text-sm italic text-foreground/70">
          Resultados reais do nosso salão
        </p>
      </div>
    </div>
  );
}
