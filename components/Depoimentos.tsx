import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10 1.5l2.59 5.25 5.8.84-4.2 4.09.99 5.77L10 14.9l-5.18 2.55.99-5.77-4.2-4.09 5.8-.84z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  name,
  text,
}: {
  name: string;
  text: string;
}) {
  return (
    <div className="relative mx-2.5 flex h-80 w-56 flex-shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-lg shadow-black/30 backdrop-blur-sm">
      <span className="pointer-events-none absolute -top-3 left-3 font-serif text-7xl leading-none text-gold/10">
        &ldquo;
      </span>
      <Stars />
      <p className="relative mt-4 flex-1 overflow-hidden text-sm leading-relaxed text-foreground/80">
        &ldquo;{text}&rdquo;
      </p>
      <p className="mt-4 font-serif text-base font-semibold text-gold">
        {name}
      </p>
    </div>
  );
}

export default function Depoimentos() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="depoimentos" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            kicker="Quem confia"
            title="Depoimentos"
            subtitle="O que dizem nossos clientes"
          />
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />

        <div className="flex w-max animate-scroll py-2">
          {doubled.map((t, i) => (
            <TestimonialCard key={`${t.name}-${i}`} name={t.name} text={t.text} />
          ))}
        </div>
      </div>
    </section>
  );
}
