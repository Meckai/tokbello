import Image from "next/image";
import { SOBRE_PARAGRAPHS, SELOS } from "@/lib/data";
import Reveal from "./Reveal";

export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-black py-20 sm:py-28"
    >
      <div
        className="absolute inset-0 opacity-15 blur-sm"
        style={{
          backgroundImage: "url(/images/sobre-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/80" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <Reveal className="order-2 md:order-1">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold/60">
            Nossa história
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gold sm:text-4xl">
            Sobre o Tok Bello
          </h2>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-sm font-semibold text-gold shadow-[0_0_20px_-4px_rgba(212,175,55,0.6)] sm:text-base">
            ✨ + de 28 anos cuidando de você
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {SOBRE_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-4 gap-1.5 sm:gap-2">
            {SELOS.map((selo) => (
              <span
                key={selo.label}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full border border-white/5 bg-white/5 px-1.5 py-2 text-center text-[10px] font-medium leading-tight text-foreground/60 backdrop-blur-sm sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs"
              >
                <span className="text-xs opacity-70 sm:text-sm">{selo.icon}</span>
                {selo.label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="order-1 flex justify-center md:order-2">
          <div className="relative rounded-2xl border border-gold/20 p-2 shadow-2xl shadow-black/50">
            <div className="relative h-80 w-72 overflow-hidden rounded-xl border-2 border-gold/50 sm:h-96 sm:w-80">
              <Image
                src="/images/dona.jpg"
                alt="Dilene, fundadora do Tok Bello"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 288px, 320px"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
