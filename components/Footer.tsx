import Image from "next/image";
import { INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-gold/10 bg-black py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center">
        <Image
          src="/images/logo.png"
          alt="Tok Bello"
          width={36}
          height={36}
          className="h-9 w-9 rounded-full object-cover"
        />

        <div className="flex gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-foreground/50 transition-colors hover:text-gold"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-foreground/50 transition-colors hover:text-gold"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-1.74-.87-2.88-1.55-4.02-3.52-.3-.52.3-.49.87-1.62.1-.2.05-.37-.05-.52-.1-.15-.79-1.91-1.08-2.61-.3-.7-.59-.6-.81-.62-.2-.01-.42-.01-.64-.01-.22 0-.58.05-.89.3-.31.24-1.18.99-1.18 2.41 0 1.42.99 2.79 1.13 2.99.14.2 1.94 2.97 4.71 4.04 2.77 1.07 2.77.72 3.27.67.5-.05 1.63-.67 1.86-1.31.23-.65.23-1.2.16-1.32-.07-.11-.27-.2-.57-.34z" />
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.95.57 3.78 1.55 5.32L2 22l4.93-1.61a9.86 9.86 0 0 0 5.11 1.39h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.06h-.01a8.13 8.13 0 0 1-4.15-1.13l-.3-.18-3.07 1 1.01-2.99-.2-.31a8.14 8.14 0 0 1-1.26-4.34c0-4.51 3.67-8.18 8.19-8.18 2.18 0 4.23.85 5.78 2.4a8.12 8.12 0 0 1 2.4 5.79c0 4.51-3.67 8.94-8.39 8.94z" />
            </svg>
          </a>
        </div>

        <p className="text-xs text-foreground/40">
          Desenvolvido por MeckAI Agency
        </p>
      </div>
    </footer>
  );
}
