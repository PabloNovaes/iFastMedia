"use client"

import { motion } from "motion/react"

const stats = [
  {
    value: "100%",
    label: "Consulenza Gratuita",
    description: "Analizziamo il tuo business senza impegno prima di proporre una strategia."
  },
  {
    value: "4",
    label: "Servizi Integrati",
    description: "Siti web, social media, advertising e SEO in un'unica strategia."
  },
  {
    value: "8+",
    label: "Settori Serviti",
    description: "Dagli studi professionali all'e-commerce, ogni settore ha la sua strategia."
  },
  {
    value: "360°",
    label: "Approccio Data-Driven",
    description: "Ogni decisione è supportata da analisi e monitoraggio costante dei risultati."
  },
]

export function Stats() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-10"
        >
          <span className="w-2 h-2 bg-primary rounded-sm shrink-0" />
          <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">I Numeri</span>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -3 }}
              className="group"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient tracking-tight mb-3">{stat.value}</div>
              <div className="border-t border-dashed border-foreground/20 group-hover:border-primary/40 pt-3 transition-colors duration-300">
                <div className="text-sm font-semibold text-foreground mb-1.5">{stat.label}</div>
                <p className="text-xs text-foreground/45 leading-relaxed">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
