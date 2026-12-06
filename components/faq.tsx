"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { PillLink } from "@/components/ui/pill-link";
import { Reveal } from "@/components/ui/reveal";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const faqs = [
  { question: "Quanto costa realizzare un sito web?", answer: "Il costo varia in base alle funzionalità richieste, al numero di pagine e agli obiettivi del progetto. Offriamo soluzioni personalizzate per ogni budget." },
  { question: "Quanto tempo serve per vedere risultati con la SEO?", answer: "Generalmente i primi risultati si possono osservare dopo alcuni mesi, mentre una crescita stabile richiede una strategia continuativa." },
  { question: "Gestite anche i social media aziendali?", answer: "Sì. Ci occupiamo di gestione completa dei social network, dalla creazione dei contenuti alle campagne sponsorizzate." },
  { question: "Posso richiedere solo campagne pubblicitarie?", answer: "Certamente. Possiamo gestire esclusivamente attività di advertising su Google, Facebook, Instagram e LinkedIn." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full px-5 md:px-8 pb-16 md:pb-28">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-20">
        <Reveal>
          <Eyebrow label="FAQ" className="mb-6" />
          <h2 className="text-ink text-[36px] md:text-5xl lg:text-[56px] leading-[1.02] tracking-[-0.045em]">
            Domande <span className="marker-lime">frequenti</span>.
          </h2>
          <p className="mt-5 text-ink/60 max-w-sm leading-relaxed">
            Non trovi la risposta che cerchi? Scrivici, ti rispondiamo entro un giorno lavorativo.
          </p>
          <PillLink href="#contact" className="mt-8">
            Parla con noi
          </PillLink>
        </Reveal>

        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.question} className="border-b border-line">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left">
                  <span className="flex items-baseline gap-5">
                    <span className="text-xs text-ink/40 tabular-nums">0{i + 1}</span>
                    <span className="text-xl md:text-2xl tracking-[-0.035em]">{f.question}</span>
                  </span>
                  <span
                    className={`relative grid place-items-center w-9 h-9 rounded-full shrink-0 transition-colors duration-300 ${
                      on ? "bg-ink" : "bg-paper"
                    }`}>
                    <i className={`absolute w-3 h-px ${on ? "bg-lime" : "bg-ink"}`} />
                    <i
                      className={`absolute w-px h-3 transition-transform duration-300 ${
                        on ? "bg-lime rotate-90" : "bg-ink"
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden">
                      <p className="pb-6 pl-9 md:pl-10 pr-14 text-ink/60 leading-relaxed max-w-xl">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
