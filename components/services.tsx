"use client";

import { ServiceVisual } from "@/components/mockups";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PillLink } from "@/components/ui/pill-link";
import { Reveal } from "@/components/ui/reveal";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const services = [
  {
    title: "Siti Web Professionali",
    description: "Il tuo sito è la tua stretta di mano digitale: la prima cosa che le persone notano di te online. Lo rendiamo solido, amichevole e indimenticabile.",
    tags: ["UI/UX Design", "Siti su Misura", "E-commerce", "CMS", "Manutenzione", "Ottimizzazione"],
  },
  {
    title: "Social Media Marketing",
    description: "Internet è un posto rumoroso. Con noi non ti limiti a distinguerti: brilli. Ti aiutiamo a essere dove sono i tuoi clienti, che sia Instagram o Google.",
    tags: ["Content Creation", "Piano Editoriale", "Community Mgmt", "Influencer"],
  },
  {
    title: "Google Ads e Meta Ads",
    description: "Creiamo campagne Search, Display, YouTube, Facebook e Instagram Ads, monitorate costantemente per massimizzare il ritorno sull'investimento.",
    tags: ["Google Ads", "Meta Ads", "Reportistica", "Ottimizzazione ROI"],
  },
  {
    title: "SEO e Posizionamento",
    description: "Miglioriamo il posizionamento del tuo sito con SEO tecnica, on-page, locale e link building per aumentare il traffico organico.",
    tags: ["SEO Tecnica", "SEO Locale", "Link Building", "Analisi Dati"],
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section id="services" className="w-full px-3 md:px-6 pb-4">
      <div className="max-w-[1240px] mx-auto rounded-[32px] md:rounded-[44px] bg-forest text-white px-5 md:px-12 lg:px-16 py-16 md:py-24 overflow-hidden relative">
        <div className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-lime/10 blur-3xl" />

        <Reveal className="relative grid lg:grid-cols-[1fr_380px] gap-8 lg:items-end mb-12 md:mb-16">
          <div>
            <Eyebrow label="Servizi" variant="dark" className="mb-6" />
            <h2 className="text-[38px] md:text-5xl lg:text-[60px] leading-[1] tracking-[-0.045em]">
              I nostri servizi. <span className="text-lime">Quattro leve, un unico obiettivo.</span>
            </h2>
          </div>
          <p className="text-white/60 text-base leading-relaxed">
            Creiamo esperienze digitali ad alte performance attraverso design strategico, ottimizzazione SEO e campagne mirate.
          </p>
        </Reveal>

        <div className="relative grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-14 items-start">
          <div className="min-w-0">
            <div className="lg:hidden flex flex-col gap-4">
              {services.map((sv, i) => (
                <Reveal key={sv.title}>
                  <article className="rounded-[28px] border border-white/10 bg-forest-2/70 p-5">
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-xs tabular-nums text-lime">0{i + 1}</span>
                      <span className="h-px flex-1 mx-4 bg-white/10" />
                      <span className="text-[11px] uppercase tracking-[0.14em] text-white/40">Servizio</span>
                    </div>
                    <h3 className="text-[28px] leading-[1.05] tracking-[-0.04em]">{sv.title}</h3>
                    <p className="mt-3 text-[15px] text-white/65 leading-relaxed">{sv.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {sv.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 rounded-2xl bg-forest p-2">
                      <ServiceVisual index={i} />
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <div role="tablist" aria-label="Servizi" className="hidden lg:flex flex-col">
              {services.map((sv, i) => {
                const on = i === active;
                return (
                  <div key={sv.title} className="border-t border-white/12 last:border-b">
                  <button
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-center gap-4 text-left py-4 md:py-5 transition-colors">
                    <span className={`text-xs tabular-nums ${on ? "text-lime" : "text-white/35"}`}>0{i + 1}</span>
                    <span
                      className={`text-2xl md:text-[32px] tracking-[-0.04em] transition-colors ${
                        on ? "text-white" : "text-white/40 group-hover:text-white/70"
                      }`}>
                      {sv.title}
                    </span>
                  </button>
                  </div>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-8 hidden lg:block">
                <p className="text-white/65 leading-relaxed max-w-md">{s.description}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <PillLink href="#contact" variant="lime" className="mt-7 lg:mt-9">
              Richiedi una consulenza
            </PillLink>
          </div>

          <div className="hidden lg:flex rounded-[28px] bg-forest-2 p-3 md:p-5 lg:self-stretch items-center"><div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}>
                <ServiceVisual index={active} />
              </motion.div>
            </AnimatePresence>
          </div></div>
        </div>
      </div>
    </section>
  );
}
