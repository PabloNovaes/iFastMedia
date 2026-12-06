"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const stats = [
  { value: "100%", label: "Strategie Personalizzate", description: "Ogni progetto nasce da un'attenta analisi del mercato e dei competitor." },
  { value: "Data-Driven", label: "Focus sui Risultati", description: "Lavoriamo per trasformare gli investimenti in risultati misurabili." },
  { value: "Continuous", label: "Supporto Continuo", description: "Accompagniamo il tuo business in ogni fase della crescita." },
  { value: "Milano", label: "Presenza Locale", description: "Esperti in SEO Locale e posizionamento strategico sul territorio." },
];

export function Stats() {
  return (
    <section className="w-full px-5 md:px-8 pb-16 md:pb-28">
      <div className="max-w-6xl mx-auto">
        <Eyebrow label="I nostri numeri" className="mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.07}
              className={`rounded-[28px] p-6 md:p-7 min-h-[200px] md:min-h-[260px] flex flex-col justify-between ${
                i === 1 ? "bg-forest text-white" : "bg-paper text-ink"
              }`}>
              <div className="text-[34px] md:text-[40px] leading-none tracking-[-0.05em]">{s.value}</div>
              <div>
                <div className={`text-[15px] font-medium mb-1.5 ${i === 1 ? "text-lime" : "text-ink"}`}>{s.label}</div>
                <p className={`text-sm leading-relaxed ${i === 1 ? "text-white/60" : "text-ink/55"}`}>{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
