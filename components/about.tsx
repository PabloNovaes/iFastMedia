"use client"

import Image from "next/image"
import Link from "next/link"
import { Users, ArrowRight } from "lucide-react"
import { motion } from "motion/react"
import { FadeIn } from "@/components/fade-in"

const stats = [
  { value: "440+", label: "Progetti Completati" },
  { value: "15+", label: "Anni di Esperienza" },
  { value: "99%", label: "Clienti Soddisfatti" },
]

export function About() {
  return (
    <section id="about" className="w-full px-6 py-24 mx-auto max-w-5xl">
      <div className="text-center mb-12">
        <FadeIn className="flex justify-center">
          <div className="flex w-fit items-center gap-1.5 py-1 pl-1.5 pr-3 rounded-full bg-white/[0.04] border border-white/10 text-xs">
            <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-400">
              <Users className="w-3 h-3" />
            </span>
            <span className="uppercase tracking-[0.18em] text-white/70">Chi Siamo</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-8">
          <h2 className="text-white text-balance max-w-4xl mx-auto">
            Progettiamo Soluzioni Uniche Per Aiutare i Brand a Distinguersi in un Panorama Digitale Competitivo
          </h2>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <FadeIn>
          <div className="relative">
            <div className="absolute -inset-3 bg-sky-500/10 blur-2xl rounded-3xl" aria-hidden="true" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                alt="Collaborazione del team"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-white/50 text-base md:text-lg mb-8 leading-relaxed">
            Uniamo tecnologia all&apos;avanguardia e design creativo per creare esperienze digitali
            su misura che elevano il tuo brand e generano risultati concreti.
          </p>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.08, ease: "easeOut" }}
              >
                <div className="text-3xl md:text-4xl font-heading font-bold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm text-white/45 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-gray-950 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-[0_8px_32px_rgba(14,165,233,0.35)]"
          >
            Inizia Ora
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}
