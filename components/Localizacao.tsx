import Image from "next/image";
import {
  ADDRESS,
  HORARIOS,
  INSTAGRAM_URL,
  MAPS_EMBED_URL,
  WHATSAPP_URL,
} from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Localizacao() {
  return (
    <section id="localizacao" className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading kicker="Venha nos visitar" title="Localização & Contato" />
        </Reveal>

        <Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-gold/30 shadow-lg shadow-black/40">
              <Image
                src="/images/entrada.png"
                alt="Fachada do Tok Bello"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <div className="absolute inset-x-0 bottom-0">
                <div className="rounded-t-2xl border-t border-x border-gold/20 bg-black/30 p-3 backdrop-blur-sm">
                  <h3 className="font-serif text-sm font-semibold text-gold">
                    Endereço
                  </h3>
                  <p className="mt-0.5 text-xs text-foreground/85">{ADDRESS}</p>

                  <h3 className="mt-2 font-serif text-sm font-semibold text-gold">
                    Horários
                  </h3>
                  <ul className="mt-0.5 space-y-0.5 text-foreground/85">
                    {HORARIOS.map((h) => (
                      <li key={h.dia} className="flex justify-between gap-4 text-xs">
                        <span>{h.dia}</span>
                        <span className="font-medium">{h.horario}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-105 hover:bg-gold-dark"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
                        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-1.74-.87-2.88-1.55-4.02-3.52-.3-.52.3-.49.87-1.62.1-.2.05-.37-.05-.52-.1-.15-.79-1.91-1.08-2.61-.3-.7-.59-.6-.81-.62-.2-.01-.42-.01-.64-.01-.22 0-.58.05-.89.3-.31.24-1.18.99-1.18 2.41 0 1.42.99 2.79 1.13 2.99.14.2 1.94 2.97 4.71 4.04 2.77 1.07 2.77.72 3.27.67.5-.05 1.63-.67 1.86-1.31.23-.65.23-1.2.16-1.32-.07-.11-.27-.2-.57-.34z" />
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.95.57 3.78 1.55 5.32L2 22l4.93-1.61a9.86 9.86 0 0 0 5.11 1.39h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.06h-.01a8.13 8.13 0 0 1-4.15-1.13l-.3-.18-3.07 1 1.01-2.99-.2-.31a8.14 8.14 0 0 1-1.26-4.34c0-4.51 3.67-8.18 8.19-8.18 2.18 0 4.23.85 5.78 2.4a8.12 8.12 0 0 1 2.4 5.79c0 4.51-3.67 8.94-8.39 8.94z" />
                      </svg>
                      Agendar pelo WhatsApp
                    </a>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-gold px-3.5 py-1.5 text-xs font-semibold text-gold transition-colors hover:bg-gold/10"
                    >
                      @salao_tokbello
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-72 w-full overflow-hidden rounded-xl border border-gold/30 shadow-lg shadow-black/40 lg:h-full">
              <iframe
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(0.9)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa - Tok Bello Salão de Beleza"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
