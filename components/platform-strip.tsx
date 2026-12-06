const items = [
  "Immobiliare",
  "Ristorazione",
  "E-commerce",
  "Servizi B2B",
  "Turismo",
  "Healthcare",
  "Studi Professionali",
  "Industria",
];

export function PlatformStrip() {
  const row = [...items, ...items];
  return (
    <section aria-label="Settori serviti" className="w-full py-14 md:py-20">
      <p className="text-center text-[11px] font-medium uppercase tracking-[0.16em] text-ink/45 mb-8 px-5">
        Progetti e collaborazioni con aziende e professionisti
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 md:gap-16 pr-12 md:pr-16">
          {row.map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-12 md:gap-16 text-2xl md:text-4xl tracking-[-0.04em] text-ink/80 whitespace-nowrap">
              {t}
              <span className="w-2 h-2 rounded-full bg-lime border border-ink/30" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
