"use client"

import { motion } from "motion/react"
import { Search, Compass, Hammer, LineChart } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Analisi",
    description: "Studiamo il tuo mercato, i competitor e il target di riferimento."
  },
  {
    icon: Compass,
    title: "Strategia",
    description: "Definiamo un piano operativo con obiettivi chiari e KPI misurabili."
  },
  {
    icon: Hammer,
    title: "Sviluppo",
    description: "Realizziamo il sito web, i contenuti e le campagne pubblicitarie."
  },
  {
    icon: LineChart,
    title: "Ottimizzazione",
    description: "Monitoriamo costantemente le performance per migliorare i risultati nel tempo."
  }
]

export function Process() {
  return (
    <section id="process" className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 justify-center">
            <span className="w-2 h-2 bg-primary rounded-sm shrink-0" />
            <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">Come Lavoriamo</span>
          </div>

          <h2 className="text-foreground mt-4 text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]">
            Il Nostro Metodo
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-foreground/10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-5 md:text-center"
            >
              <div className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-background border border-primary/30 flex items-center justify-center">
                <step.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-xs text-foreground/35 font-medium tracking-widest uppercase">0{index + 1}</span>
                <h3 className="text-lg font-semibold text-foreground mt-1 mb-2 tracking-tight">{step.title}</h3>
                <p className="text-foreground/50 text-sm max-w-[220px] md:mx-auto">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
