"use client"

import Image from "next/image"
import Link from "next/link"
import { Target, Palette, TrendingUp, Headset, BarChart3, Sparkles, ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { AdsMockup } from "@/components/device-mockups"

const strengths = [
  { icon: Target, label: "Strategie personalizzate" },
  { icon: Palette, label: "Design moderno e professionale" },
  { icon: TrendingUp, label: "Esperienza in marketing digitale" },
  { icon: Headset, label: "Supporto continuo" },
  { icon: BarChart3, label: "Analisi dati e reportistica" },
  { icon: Sparkles, label: "Focus su lead e conversioni", featured: true },
]

export function About() {
  return (
    <section id="about" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-primary rounded-sm shrink-0" />
            <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">Chi Siamo</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="max-w-3xl text-3xl md:text-4xl lg:text-[50px] font-bold leading-[1.1] tracking-[-1px]">
              <span className="text-foreground">Creiamo strategie digitali su misura per aiutare le aziende a </span>
              <span className="text-foreground/35">distinguersi e crescere nel proprio settore.</span>
            </h2>

            <Link
              href="#services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground shrink-0 pb-1 border-b border-foreground/20 hover:border-primary hover:text-primary transition-colors duration-300 w-fit"
            >
              Scopri di Più
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative pb-10 pr-10"
          >
            <div className="absolute -inset-6 bg-primary/10 blur-3xl rounded-[2.5rem]" />
            <motion.div
              whileHover={{ scale: 1.02, rotate: -0.5 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl overflow-hidden ring-1 ring-foreground/10 shadow-2xl shadow-black/20"
            >
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop"
                alt="Team dell'agenzia al lavoro su una strategia digitale"
                width={700}
                height={500}
                className="w-full h-auto object-cover grayscale-[30%] contrast-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -4 }}
              className="hidden sm:block absolute bottom-0 right-0 w-44 z-10"
            >
              <AdsMockup className="shadow-2xl shadow-black/60 ring-1 ring-white/10" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-foreground/55 text-base md:text-lg mb-8">
              Ogni progetto nasce da un&apos;attenta analisi del mercato, dei competitor e degli obiettivi aziendali. Lavoriamo con un approccio data-driven per trasformare investimenti pubblicitari e attività digitali in risultati misurabili.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength.label}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.07 }}
                  whileHover={{ y: -3 }}
                  className={
                    strength.featured
                      ? "col-span-2 flex items-center gap-3 rounded-2xl border border-primary/25 bg-gradient-to-br from-neutral-950 via-black to-neutral-950 px-4 py-4 shadow-lg shadow-black/20"
                      : "flex items-center gap-3 rounded-2xl border border-foreground/8 bg-foreground/[0.03] hover:border-primary/25 hover:bg-primary/5 hover:shadow-md transition-all duration-300 px-4 py-4"
                  }
                >
                  <span className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${
                    strength.featured ? "bg-primary/20" : "bg-primary/10"
                  }`}>
                    <strength.icon className="w-4 h-4 text-primary" />
                  </span>
                  <span className={`text-sm tracking-tight ${strength.featured ? "text-white" : "text-foreground"}`}>{strength.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
              >
                Richiedi una Consulenza Gratuita
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
