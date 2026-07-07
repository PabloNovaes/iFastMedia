"use client"

import { motion } from "motion/react"
import { Briefcase, Building2, UtensilsCrossed, ShoppingCart, Factory, Handshake, Plane, HeartPulse, ArrowUpRight } from "lucide-react"

const sectors = [
  {
    title: "Studi Professionali",
    icon: Briefcase,
    note: "Avvocati, commercialisti, consulenti",
    tags: ["Siti Web", "SEO Locale"],
    accent: true,
  },
  {
    title: "Immobiliare",
    icon: Building2,
    note: "Agenzie e portali immobiliari",
    tags: ["Siti Web", "Google Ads"],
  },
  {
    title: "Ristorazione",
    icon: UtensilsCrossed,
    note: "Ristoranti, bar e locali",
    tags: ["Social Media", "SEO Locale"],
  },
  {
    title: "E-commerce",
    icon: ShoppingCart,
    note: "Vendita online e marketplace",
    tags: ["E-commerce", "Google Ads"],
    accent: true,
  },
  {
    title: "Industria",
    icon: Factory,
    note: "Aziende manifatturiere e B2B",
    tags: ["Siti Web", "SEO"],
  },
  {
    title: "Servizi B2B",
    icon: Handshake,
    note: "Consulenza e servizi alle imprese",
    tags: ["Siti Web", "LinkedIn"],
  },
  {
    title: "Turismo e Hospitality",
    icon: Plane,
    note: "Hotel, resort e tour operator",
    tags: ["Social Media", "Google Ads"],
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    note: "Cliniche e studi medici",
    tags: ["Siti Web", "SEO Locale"],
  },
]

export function Projects() {
  return (
    <section id="sectors" className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 justify-center mb-4">
            <span className="w-2 h-2 bg-primary rounded-sm shrink-0" />
            <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">Settori</span>
          </div>

          <h2 className="text-foreground mt-4 mb-6 text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]">
            Settori in cui Operiamo
          </h2>

          <p className="text-foreground/50 text-base md:text-lg max-w-2xl mx-auto">
            Aiutiamo attività locali, PMI, e-commerce e liberi professionisti a sviluppare una presenza digitale efficace. Ogni strategia viene costruita su misura per le esigenze specifiche del cliente.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className={`group relative flex flex-col gap-4 rounded-2xl border overflow-hidden p-5 transition-all duration-300 hover:shadow-xl ${
                sector.accent
                  ? "border-primary/25 bg-gradient-to-br from-neutral-950 via-black to-neutral-950 hover:shadow-black/40"
                  : "border-foreground/8 bg-foreground/[0.03] hover:border-primary/25 hover:bg-primary/5 hover:shadow-black/5"
              }`}
            >
              <div className="absolute -inset-4 bg-primary/15 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative flex items-start justify-between">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-primary/70 group-hover:scale-110 ${
                  sector.accent ? "bg-white/10" : "bg-neutral-900"
                }`}>
                  <sector.icon className="w-5 h-5 text-primary transition-colors duration-300 group-hover:text-white" />
                </div>
                <ArrowUpRight className={`w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ${sector.accent ? "text-white/40" : "text-foreground/30"}`} />
              </div>

              <div className="relative flex-1">
                <h3 className={`text-sm font-semibold tracking-tight mb-1 ${sector.accent ? "text-white" : "text-foreground"}`}>{sector.title}</h3>
                <p className={`text-xs leading-relaxed ${sector.accent ? "text-white/50" : "text-foreground/55"}`}>{sector.note}</p>
              </div>

              <div className="relative flex flex-wrap gap-1.5">
                {sector.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[10px] font-medium tracking-wide border rounded-full px-2 py-1 ${
                      sector.accent ? "text-primary border-primary/30" : "text-primary border-primary/25"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
