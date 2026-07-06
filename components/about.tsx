"use client"

import Image from "next/image"
import Link from "next/link"
import { Users } from "lucide-react"
import { motion } from "motion/react"

const stats = [
  { value: "440+", label: "Progetti Completati" },
  { value: "15+", label: "Anni di Esperienza" },
  { value: "99%", label: "Clienti Soddisfatti" },
]

export function About() {
  return (
    <section id="about" className="w-full px-6 md:px-12 lg:px-20 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-100 rounded-full px-4 py-2 mb-8">
            <div className="w-6 h-6 bg-[#22B8CF] rounded-full flex items-center justify-center">
              <Users className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-medium tracking-widest uppercase">Chi Siamo</span>
          </div>

          <h2 className="text-foreground mb-6 text-balance max-w-4xl mx-auto">
            Progettiamo Soluzioni Uniche Per Aiutare i Brand a Distinguersi e Prosperare in un Panorama Digitale Competitivo
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-xl shadow-black/10"
            >
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                alt="Collaborazione del team"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-muted-foreground text-base md:text-lg mb-8">
              Uniamo tecnologia all&apos;avanguardia e design creativo, sfruttando il potere di Framer per creare esperienze digitali su misura che elevano il tuo brand e generano risultati.
            </p>

            <div className="grid grid-cols-3 gap-8 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                >
                  <div className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{stat.value}</div>
                  <div className="text-sm text-muted-foreground tracking-wide mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#22B8CF] hover:bg-[#1DA3B8] text-white px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#22B8CF]/25"
              >
                Inizia Ora
                <span>→</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
