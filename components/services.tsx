"use client"

import Link from "next/link"
import { Globe, Code, Palette, PenTool, LayoutGrid, ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/fade-in"

const accents = [
  { chip: "bg-sky-500/15 text-sky-400", glow: "bg-sky-500/20", border: "hover:border-sky-500/30" },
  { chip: "bg-violet-500/15 text-violet-400", glow: "bg-violet-500/20", border: "hover:border-violet-500/30" },
  { chip: "bg-emerald-500/15 text-emerald-400", glow: "bg-emerald-500/20", border: "hover:border-emerald-500/30" },
  { chip: "bg-amber-500/15 text-amber-400", glow: "bg-amber-500/20", border: "hover:border-amber-500/30" },
]

const services = [
  {
    icon: Globe,
    title: "Web Design",
    description:
      "Progettiamo siti web straordinari che trasmettono il messaggio giusto del brand e sono orientati alla conversione.",
  },
  {
    icon: Code,
    title: "Sviluppo Web",
    description:
      "Sviluppiamo siti web veloci, perfettamente responsive e ottimizzati per SEO, con le migliori pratiche di sviluppo.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Progettiamo app web e mobile intuitive focalizzate sul coinvolgimento e sull'aumento della retention.",
  },
  {
    icon: PenTool,
    title: "Brand Design",
    description:
      "Creiamo identità di brand coinvolgenti che risuonano con il tuo pubblico e ti differenziano dalla concorrenza.",
  },
]

export function Services() {
  return (
    <section id="services" className="w-full px-6 py-24 mx-auto max-w-5xl">
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
        <div className="md:sticky md:top-28 md:self-start">
          <FadeIn>
            <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-white/[0.04] border border-white/10 text-xs">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400">
                <LayoutGrid className="w-3 h-3" />
              </span>
              <span className="uppercase tracking-[0.18em] text-white/70">I Nostri Servizi</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="mt-8">
            <h2 className="text-white">Scopri Le Nostre Capacità</h2>
          </FadeIn>

          <FadeIn delay={0.16} className="mt-6">
            <p className="text-white/50 text-base md:text-lg max-w-md leading-relaxed">
              I nostri servizi di design e sviluppo offrono una soluzione completa per lanciare un
              sito web straordinario, dal brainstorming all&apos;esecuzione impeccabile.
            </p>
          </FadeIn>

          <FadeIn delay={0.24} className="mt-8">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-gray-950 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-[0_8px_32px_rgba(14,165,233,0.35)]"
            >
              Inizia Ora
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>

        <div className="space-y-4">
          {services.map((service, i) => {
            const accent = accents[i % accents.length]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -3 }}
                className={`group relative overflow-hidden rounded-2xl bg-white/[0.03] border border-white/8 p-6 transition-all duration-300 hover:bg-white/[0.05] ${accent.border}`}
              >
                <div
                  className={`absolute -right-8 -top-8 w-24 h-24 rounded-full ${accent.glow} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  aria-hidden="true"
                />
                <div className="relative flex gap-4">
                  <span className={`flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl ${accent.chip}`}>
                    <service.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-heading font-bold text-white mb-1.5 tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/45 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
