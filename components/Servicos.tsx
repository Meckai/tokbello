import Image from "next/image";
import { SERVICES } from "@/lib/data";

export default function Servicos() {
  return (
    <section id="servicos" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-serif text-3xl font-bold text-gold sm:text-4xl">
          Nossos Serviços
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-foreground/70">
          Um salão completo para cuidar de cada detalhe da sua beleza.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-xl border border-gold/20 bg-white/5 shadow-lg shadow-black/30 transition-transform hover:-translate-y-1"
            >
              <div className="relative h-40 w-full">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gold/30 via-black to-black">
                    <span className="text-6xl">{service.icon}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold text-gold">
                  {service.icon} {service.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-foreground/85">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-gold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
