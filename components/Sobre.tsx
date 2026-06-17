import Image from "next/image";
import { SOBRE_PARAGRAPHS, SELOS } from "@/lib/data";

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
        <div className="order-2 md:order-1">
          <h2 className="font-serif text-3xl font-bold text-gold sm:text-4xl">
            Sobre o Tok Bello
          </h2>

          <div className="mt-4 inline-block rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-sm font-semibold text-gold sm:text-base">
            + de 28 anos cuidando de você
          </div>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {SOBRE_PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {SELOS.map((selo) => (
              <span
                key={selo.label}
                className="flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-sm font-medium text-foreground/90"
              >
                <span className="text-lg">{selo.icon}</span>
                {selo.label}
              </span>
            ))}
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <div className="relative h-80 w-72 overflow-hidden rounded-2xl border-2 border-gold/40 shadow-2xl shadow-black/50 sm:h-96 sm:w-80">
            <Image
              src="/images/dona.jpg"
              alt="Dilene, fundadora do Tok Bello"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 288px, 320px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
