"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/data";

export default function Servicos() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="servicos" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            kicker="O que oferecemos"
            title="Nossos Serviços"
            subtitle="Um salão completo para cuidar de cada detalhe da sua beleza."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const isActive = active === i;
            return (
              <Reveal key={service.title}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive((cur) => (cur === i ? null : cur))}
                  onClick={() => setActive((cur) => (cur === i ? null : i))}
                  className={`relative h-72 cursor-pointer overflow-hidden rounded-xl border shadow-lg shadow-black/30 transition-all hover:-translate-y-1 ${
                    isActive
                      ? "border-gold/70 ring-2 ring-gold/50"
                      : "border-gold/20"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className={`object-cover transition-transform duration-500 ${
                      isActive ? "scale-105" : ""
                    }`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-300 ${
                      isActive ? "bg-black/75" : "bg-black/55"
                    }`}
                  />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-5 text-center">
                    <h3 className="font-serif text-xl font-semibold text-gold">
                      {service.title}
                    </h3>
                    <ul
                      className={`w-full space-y-1.5 overflow-hidden text-sm text-foreground/90 transition-all duration-300 ${
                        isActive ? "mt-3 max-h-56 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-left">
                          <span className="mt-1 text-gold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
