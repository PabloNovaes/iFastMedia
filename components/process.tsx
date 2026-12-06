"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  { title: "Analisi e Strategia", description: "Studiamo a fondo il tuo brand, i tuoi obiettivi e il tuo pubblico. Attraverso discussioni collaborative e ricerca, costruiamo una roadmap chiara su misura per te." },
  { title: "Design e Creatività", description: "Trasformiamo la strategia in un'identità visiva coerente: sito, contenuti e campagne che parlano la lingua del tuo brand." },
  { title: "Sviluppo e Lancio", description: "Realizziamo il sito web, le campagne pubblicitarie e i contenuti social, testando ogni dettaglio prima del lancio ufficiale." },
  { title: "Ottimizzazione Continua", description: "Monitoriamo costantemente le performance e ottimizziamo la strategia nel tempo per migliorare sempre i risultati." },
];

export function Process() {
  return (
    <section id="process" className="w-full px-5 md:px-8 py-16 md:py-28">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12 md:mb-16">
          <Eyebrow label="Come Lavoriamo" className="mb-6" />
          <h2 className="mx-auto max-w-3xl text-ink text-[36px] md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.045em]">
            Dall&apos;idea all&apos;impatto: il nostro metodo lo rende <span className="marker-lime">semplice</span>.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.07}
              className="group relative rounded-[28px] bg-paper p-6 md:p-7 min-h-[300px] md:min-h-[360px] flex flex-col justify-between transition-colors duration-500 hover:bg-forest hover:text-white">
              <div className="flex items-start justify-between">
                <span className="text-xs text-ink/45 group-hover:text-white/50">0{i + 1}</span>
                <span className="flex gap-1.5">
                  {steps.map((_, d) => (
                    <i
                      key={d}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        d <= i ? "bg-ink group-hover:bg-lime" : "bg-ink/12 group-hover:bg-white/15"
                      }`}
                    />
                  ))}
                </span>
              </div>
              <div>
                <h3 className="text-[26px] leading-[1.05] tracking-[-0.04em] mb-3 lg:min-h-[2.1em]">{s.title}</h3>
                <p className="text-sm leading-relaxed text-ink/60 group-hover:text-white/65">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
