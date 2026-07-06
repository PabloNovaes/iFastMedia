"use client"

import Link from "next/link"
import { motion } from "motion/react"

export function ContactCTA() {
  return (
    <section id="contact" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-50 to-cyan-100 px-8 py-16 md:py-20"
        >
          {/* Decorative animated elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{ 
                x: [0, 20, 0],
                y: [0, -10, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-10 w-20 h-20 bg-[#22B8CF]/10 rounded-full blur-xl"
            />
            <motion.div
              animate={{ 
                x: [0, -15, 0],
                y: [0, 15, 0],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-10 right-10 w-32 h-32 bg-[#22B8CF]/15 rounded-full blur-2xl"
            />
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path 
                d="M0 200 Q 100 100, 200 200 T 400 200 T 600 200 T 800 200" 
                stroke="#22B8CF" 
                strokeWidth="2" 
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.path 
                d="M0 250 Q 100 150, 200 250 T 400 250 T 600 250 T 800 250" 
                stroke="#22B8CF" 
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
              className="inline-flex items-center gap-2 bg-white border border-cyan-200 rounded-full px-4 py-2 mb-8 shadow-sm"
            >
              <div className="w-2 h-2 bg-[#22B8CF] rounded-full" />
              <span className="text-xs font-medium tracking-widest uppercase">Contattaci</span>
            </motion.div>

            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-foreground mb-8 text-balance"
            >
              Hai un&apos;Idea di Progetto in Mente?
            </motion.h2>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="mailto:hello@ifastmedia.com"
                className="inline-flex items-center gap-2 bg-[#22B8CF] hover:bg-[#1DA3B8] text-white px-8 py-4 rounded-full text-sm font-medium transition-all duration-300 shadow-lg shadow-[#22B8CF]/30 hover:shadow-xl hover:shadow-[#22B8CF]/40"
              >
                Inizia Progetto
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
