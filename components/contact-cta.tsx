"use client"

import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/fade-in"

export function ContactCTA() {
  return (
    <section id="contact" className="w-full px-6 py-24 mx-auto max-w-5xl">
      <FadeIn>
        <div className="relative overflow-hidden rounded-3xl border border-sky-500/25 bg-gradient-to-br from-sky-950/60 via-sky-950/20 to-transparent px-8 py-16 md:py-20">
          {/* Ambient glows */}
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 20, 0], y: [0, -12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 left-10 w-40 h-40 bg-sky-500/20 rounded-full blur-3xl"
          />
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, -16, 0], y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-10 w-48 h-48 bg-sky-600/15 rounded-full blur-3xl"
          />

          <div className="relative text-center">
            <div className="flex justify-center">
              <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-black/40 backdrop-blur-xl border border-white/12 text-xs">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/20 text-sky-400">
                  <MessageCircle className="w-3 h-3" />
                </span>
                <span className="uppercase tracking-[0.18em] text-white/70">Contattaci</span>
              </div>
            </div>

            <h2 className="text-white mt-8 mb-8 text-balance max-w-2xl mx-auto">
              Hai un&apos;Idea di Progetto in Mente?
            </h2>

            <Link
              href="mailto:hello@ifastmedia.com"
              className="group inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-gray-950 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-200 shadow-[0_8px_32px_rgba(14,165,233,0.35)] hover:shadow-[0_12px_40px_rgba(14,165,233,0.45)]"
            >
              Inizia Progetto
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
