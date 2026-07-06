"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"

export function Hero() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-12 md:py-16">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white border border-border rounded-full px-4 py-2 mb-8"
        >
          <div className="w-2 h-2 bg-[#22B8CF] rounded-full" />
          <span className="text-xs font-medium tracking-widest uppercase">Agenzia di Design e Sviluppo</span>
        </motion.div>

        <motion.h1 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-foreground mb-6 text-balance max-w-4xl mx-auto"
        >
          Collabora Con Un&apos;Agenzia di Design Premiata
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8"
        >
          Collaboriamo con te per creare un modello di business di successo che rifletta autenticamente la tua visione unica, raggiungendo i tuoi obiettivi di conversione.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#22B8CF] hover:bg-[#1DA3B8] text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#22B8CF]/25"
          >
            Inizia Ora
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>

        <motion.div 
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 md:mt-16 relative max-w-4xl mx-auto"
        >
          <motion.div 
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=500&fit=crop"
              alt="Riunione di squadra in ufficio moderno"
              width={900}
              height={500}
              className="w-full h-auto object-cover"
              priority
            />
          </motion.div>
          
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-2 flex items-center gap-2 shadow-lg"
          >
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-[#22B8CF] border-2 border-white" />
              <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-white" />
              <div className="w-6 h-6 rounded-full bg-[#1DA3B8] border-2 border-white" />
            </div>
            <span className="text-xs font-medium tracking-wide">50K+ Clienti Soddisfatti</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
