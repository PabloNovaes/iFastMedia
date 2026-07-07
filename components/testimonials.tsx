"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "In sei mesi abbiamo raddoppiato i lead qualificati dal sito. Il team ha capito il nostro settore fin dal primo incontro e la strategia si è vista nei numeri, non solo nelle slide.",
    name: "Alessandro Ferri",
    role: "CEO, Studio Legale Ferri & Associati",
    seed: "Alessandro",
  },
  {
    quote: "Approccio serio e trasparente. Ogni mese ricevo un report chiaro con risultati reali su Google e Meta Ads, senza tecnicismi inutili. Finalmente un partner e non solo un fornitore.",
    name: "Chiara Bellini",
    role: "Marketing Manager, Bellini Immobiliare",
    seed: "Chiara",
  },
  {
    quote: "Il nuovo e-commerce ha triplicato il tasso di conversione rispetto alla piattaforma precedente. Velocità, design e SEO tecnica curati nei minimi dettagli.",
    name: "Davide Conti",
    role: "Founder, Conti Home & Living",
    seed: "Davide",
  },
]

export function Testimonials() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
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
            <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">Testimonianze</span>
          </div>

          <h2 className="text-foreground mt-4 text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]">
            La Fiducia dei Nostri Clienti
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative flex flex-col rounded-2xl border border-foreground/8 bg-foreground/[0.02] p-6 md:p-7 hover:border-primary/25 hover:shadow-xl transition-all duration-300"
            >
              <Quote className="w-7 h-7 text-primary/20 mb-4" fill="currentColor" />

              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-primary fill-primary" />
                ))}
              </div>

              <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-foreground/8">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10 shrink-0">
                  <Image
                    src={`https://api.dicebear.com/9.x/notionists/svg?seed=${t.seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`}
                    alt=""
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground tracking-tight">{t.name}</div>
                  <div className="text-xs text-foreground/45">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
