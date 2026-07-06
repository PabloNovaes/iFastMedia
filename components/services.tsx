"use client"

import Link from "next/link"
import { Globe, Code, Palette, PenTool } from "lucide-react"
import { motion } from "motion/react"

const services = [
  {
    icon: Globe,
    title: "Web Design",
    description: "Progettiamo siti web straordinari che trasmettono il messaggio giusto del brand e sono altamente orientati alla conversione."
  },
  {
    icon: Code,
    title: "Sviluppo Web",
    description: "Sviluppiamo siti web veloci, perfettamente responsive e ottimizzati per SEO, costruiti con le migliori pratiche di sviluppo."
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Progettiamo app web e mobile intuitive focalizzate sul coinvolgimento degli utenti e sull&apos;aumento della retention."
  },
  {
    icon: PenTool,
    title: "Brand Design",
    description: "Creiamo identità di brand coinvolgenti che risuonano con il tuo pubblico e ti differenziano dalla concorrenza."
  }
]

export function Services() {
  return (
    <section id="services" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 mb-8">
              <div className="w-2 h-2 bg-[#22B8CF] rounded-full" />
              <span className="text-xs font-medium tracking-widest uppercase">I Nostri Servizi</span>
            </div>

            <h2 className="text-foreground mb-6">
              Scopri Le Nostre Capacità
            </h2>

            <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-lg">
              I nostri eccezionali servizi di design e sviluppo offrono una soluzione completa per lanciare un sito web straordinario, coprendo ogni aspetto dal brainstorming all&apos;esecuzione impeccabile.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#22B8CF] hover:bg-[#1DA3B8] text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#22B8CF]/25"
              >
                Inizia Ora
                <span>→</span>
              </Link>
            </motion.div>
          </motion.div>

          <div className="space-y-8">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex gap-4 group cursor-pointer"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center group-hover:bg-[#22B8CF] transition-colors duration-300"
                >
                  <service.icon className="w-5 h-5 text-[#22B8CF] group-hover:text-white transition-colors duration-300" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 tracking-tight">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
