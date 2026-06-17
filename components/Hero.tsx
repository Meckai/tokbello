import { WHATSAPP_URL } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden pt-14"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/salao.mp4"
        poster="/images/entrada.png"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <h1 className="font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
          Cuidando da sua beleza{" "}
          <span className="text-gold">desde 1996</span>
        </h1>
        <p className="mt-5 text-lg text-white/90 sm:text-xl">
          Salão completo no coração de Nazaré, Belém
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-base font-semibold text-black shadow-lg shadow-black/40 transition-transform hover:scale-105 hover:bg-gold-dark"
        >
          Agendar pelo WhatsApp
        </a>
      </div>
    </section>
  );
}
