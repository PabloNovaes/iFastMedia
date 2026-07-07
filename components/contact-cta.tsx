"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"

export function ContactCTA() {
  return (
    <section id="contact" className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden border border-primary/25 bg-gradient-to-br from-neutral-950 via-black to-neutral-950 px-8 py-16 md:py-20"
        >
          {/* Decorative animated elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                x: [0, 20, 0],
                y: [0, -10, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-10 w-20 h-20 bg-primary/15 rounded-full blur-xl"
            />
            <motion.div
              animate={{
                x: [0, -15, 0],
                y: [0, 15, 0],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 right-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
            />
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path
                d="M0 200 Q 100 100, 200 200 T 400 200 T 600 200 T 800 200"
                stroke="#ff3b30"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path
                d="M0 250 Q 100 150, 200 250 T 400 250 T 600 250 T 800 250"
                stroke="#ff3b30"
                strokeWidth="2"
                fill="none"
                opacity="0.5"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.3, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <div className="relative text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-xl border border-white/12 rounded-full px-4 py-2 mb-8"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium tracking-widest uppercase text-white">Contattaci</span>
            </motion.div>

            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-white mb-6 text-balance text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]"
            >
              Richiedi una Consulenza Gratuita
            </motion.h2>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-white/60 text-base md:text-lg max-w-xl mx-auto mb-8"
            >
              Hai un progetto da sviluppare o vuoi migliorare la tua presenza online? Analizzeremo il tuo business e ti proporremo una strategia digitale efficace per raggiungere i tuoi obiettivi di crescita.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-8"
            >
              {["Milano, Italia", "Consulenza Gratuita", "Budget su Misura"].map((fact) => (
                <span
                  key={fact}
                  className="text-xs font-medium tracking-wide text-white/60 border border-white/10 rounded-full px-3 py-1.5"
                >
                  {fact}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="mailto:hello@webfastagency.it"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
              >
                Parliamo del Tuo Progetto
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
