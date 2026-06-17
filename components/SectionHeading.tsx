export default function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-3 h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold/60">
        {kicker}
      </p>
      <h2 className="mt-2 font-serif text-3xl font-bold text-gold sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl text-foreground/70">{subtitle}</p>
      )}
    </div>
  );
}
