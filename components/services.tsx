"use client"

import { useState } from "react"
import Link from "next/link"
import { Globe, Share2, Megaphone, Search, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { SiteMockup, SocialMockup, AdsMockup, SearchMockup } from "@/components/device-mockups"

const services = [
  {
    icon: Globe,
    title: "Siti Web Professionali",
    description: "Progettiamo e sviluppiamo siti aziendali, e-commerce, landing page e portali moderni, veloci e ottimizzati per i motori di ricerca.",
    Mockup: SiteMockup,
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Gestiamo Instagram, Facebook, LinkedIn e TikTok con content creation, piano editoriale e community management su misura per il tuo brand.",
    Mockup: SocialMockup,
  },
  {
    icon: Megaphone,
    title: "Google Ads e Meta Ads",
    description: "Creiamo campagne Search, Display, YouTube, Facebook e Instagram Ads, monitorate costantemente per massimizzare il ritorno sull'investimento.",
    Mockup: AdsMockup,
  },
  {
    icon: Search,
    title: "SEO e Posizionamento",
    description: "Miglioriamo il posizionamento del tuo sito con SEO tecnica, on-page, locale e link building per aumentare il traffico organico.",
    Mockup: SearchMockup,
  }
]

export function Services() {
  const [active, setActive] = useState(0)
  const ActiveMockup = services[active].Mockup

  return (
    <section id="services" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24 bg-neutral-950 text-white">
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
            <span className="text-xs font-medium tracking-widest uppercase text-white/50">I Nostri Servizi</span>
          </div>

          <h2 className="text-white mt-4 mb-6 text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]">
            Più Traffico, Più Contatti, Più Clienti
          </h2>

          <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto">
            Realizziamo siti web professionali, e-commerce, campagne pubblicitarie online e strategie social che aumentano visibilità, lead e vendite.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="border-t border-white/10">
            {services.map((service, index) => {
              const isActive = index === active
              return (
                <motion.button
                  key={service.title}
                  onClick={() => setActive(index)}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className={`group w-full text-left flex gap-4 py-6 px-3 border-b border-white/10 transition-all duration-300 ${
                    isActive ? "bg-white/5" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span className={`text-xs font-medium pt-1 w-6 shrink-0 transition-colors ${isActive ? "text-primary" : "text-white/35"}`}>
                    0{index + 1}
                  </span>
                  <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                    isActive ? "bg-primary" : "bg-white/10"
                  }`}>
                    <service.icon className={`w-4 h-4 transition-colors duration-300 ${isActive ? "text-white" : "text-white/70"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold mb-1.5 tracking-tight flex items-center gap-1.5 transition-colors ${
                      isActive ? "text-white" : "text-white/70"
                    }`}>
                      {service.title}
                      <ArrowUpRight className={`w-4 h-4 text-primary transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"}`} />
                    </h3>
                    <AnimatePresence>
                      {isActive && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-white/50 text-sm overflow-hidden"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>
              )
            })}
          </div>

          <div className="relative order-first md:order-last mb-2 md:mb-0">
            <div className="absolute -inset-8 bg-primary/10 blur-3xl rounded-full" />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative max-w-[220px] md:max-w-sm mx-auto"
              >
                <ActiveMockup className="shadow-2xl shadow-black/50" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex justify-center mt-12"
        >
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
          >
            Richiedi una Consulenza Gratuita
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
