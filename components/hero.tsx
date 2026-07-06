"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/fade-in"

export function Hero() {
  return (
    <section className="relative w-full px-6 py-24 mx-auto max-w-6xl">
      <div className="text-center">
        <FadeIn className="flex justify-center">
          <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-white/[0.04] border border-white/10 text-xs">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400">
              <Sparkles className="w-3 h-3" />
            </span>
            <span className="uppercase tracking-[0.18em] text-white/70">Agenzia di Design e Sviluppo</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-8">
          <h1 className="text-white text-balance max-w-4xl mx-auto">
            Collabora Con Un&apos;Agenzia di Design Premiata
          </h1>
        </FadeIn>

        <FadeIn delay={0.16} className="mt-6">
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Collaboriamo con te per creare un modello di business di successo che rifletta
            autenticamente la tua visione unica, raggiungendo i tuoi obiettivi di conversione.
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
        className="mt-16 relative max-w-4xl mx-auto"
      >
        {/* Ambient glow */}
        <div className="absolute -inset-4 bg-sky-500/10 blur-2xl rounded-3xl" aria-hidden="true" />

        <div className="relative rounded-2xl overflow-hidden border border-white/10">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=500&fit=crop"
            alt="Riunione di squadra in ufficio moderno"
            width={900}
            height={500}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 30, delay: 0.7 }}
          className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-xl border border-white/12 rounded-full px-4 py-2 flex items-center gap-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        >
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-sky-400 border-2 border-black/40" />
            <div className="w-6 h-6 rounded-full bg-white/30 border-2 border-black/40" />
            <div className="w-6 h-6 rounded-full bg-sky-600 border-2 border-black/40" />
          </div>
          <span className="text-xs font-medium tracking-wide text-white">50K+ Clienti Soddisfatti</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
