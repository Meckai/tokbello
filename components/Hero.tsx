import { WHATSAPP_URL } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden pt-14"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/images/entrada.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(/images/logo.png)",
          backgroundSize: "45% auto",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <video
        className="absolute left-1/2 top-1/2 w-[160%] -translate-x-1/2 -translate-y-1/2 sm:w-[120%]"
        src="/videos/salao.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h1 className="text-balance font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
          Cuidando da sua beleza{" "}
          <span className="text-gold">desde 1996</span>
        </h1>
        <p className="mt-5 text-lg text-white/90 sm:text-xl">
          Seu salão completo no coração de Nazaré, Belém.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-base font-semibold text-black shadow-lg shadow-black/40 transition-transform hover:scale-105 hover:bg-gold-dark"
          >
            Agende pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="text-sm font-medium text-white/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Ver serviços ↓
          </a>
        </div>
      </div>

      <a
        href="#sobre"
        aria-label="Rolar para baixo"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/60 transition-colors hover:text-gold"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-6 w-6"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
