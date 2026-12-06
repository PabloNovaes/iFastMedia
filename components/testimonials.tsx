"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const testimonials = [
  {
    metric: "2x",
    metricLabel: "lead qualificati in 6 mesi",
    quote: "Il team ha capito il nostro settore fin dal primo incontro e la strategia si è vista nei numeri, non solo nelle slide.",
    name: "Alessandro Ferri",
    role: "CEO, Studio Legale Ferri & Associati",
  },
  {
    metric: "Report",
    metricLabel: "chiari ogni mese, senza tecnicismi",
    quote: "Approccio serio e trasparente. Ogni mese ricevo risultati reali su Google e Meta Ads. Finalmente un partner e non solo un fornitore.",
    name: "Chiara Bellini",
    role: "Marketing Manager, Bellini Immobiliare",
  },
  {
    metric: "3x",
    metricLabel: "tasso di conversione dell'e-commerce",
    quote: "Velocità, design e SEO tecnica curati nei minimi dettagli. Il nuovo shop converte il triplo rispetto alla piattaforma precedente.",
    name: "Davide Conti",
    role: "Founder, Conti Home & Living",
  },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

export function Testimonials() {
  return (
    <section className="w-full px-5 md:px-8 pb-16 md:pb-28">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12 md:mb-16">
          <Eyebrow label="Testimonianze" className="mb-6" />
          <h2 className="text-ink text-[36px] md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.045em]">
            La fiducia dei nostri <span className="marker-lime">clienti</span>.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.08}
              className={`rounded-[28px] p-6 md:p-8 flex flex-col justify-between min-h-[420px] ${
                i === 1 ? "bg-forest text-white" : "bg-paper text-ink"
              }`}>
              <div>
                <div className="text-[64px] md:text-[76px] leading-none tracking-[-0.06em]">{t.metric}</div>
                <div className={`text-sm mt-2 ${i === 1 ? "text-lime" : "text-ink/55"}`}>{t.metricLabel}</div>
              </div>
              <div>
                <p className={`text-[17px] leading-snug tracking-[-0.015em] mb-7 ${i === 1 ? "text-white/85" : "text-ink/80"}`}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className={`flex items-center gap-3 pt-5 border-t ${i === 1 ? "border-white/12" : "border-ink/10"}`}>
                  <span
                    className={`grid place-items-center w-10 h-10 rounded-full text-xs font-medium ${
                      i === 1 ? "bg-lime text-ink" : "bg-ink text-lime"
                    }`}>
                    {initials(t.name)}
                  </span>
                  <div>
                    <div className="text-sm font-medium">{t.name}</div>
                    <div className={`text-xs ${i === 1 ? "text-white/50" : "text-ink/50"}`}>{t.role}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
