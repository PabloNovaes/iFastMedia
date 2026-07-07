"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"

const faqs = [
  {
    question: "Quanto costa realizzare un sito web?",
    answer: "Il costo varia in base alle funzionalità richieste, al numero di pagine e agli obiettivi del progetto. Offriamo soluzioni personalizzate per ogni budget."
  },
  {
    question: "Quanto tempo serve per vedere risultati con la SEO?",
    answer: "Generalmente i primi risultati si possono osservare dopo alcuni mesi, mentre una crescita stabile richiede una strategia continuativa."
  },
  {
    question: "Gestite anche i social media aziendali?",
    answer: "Sì. Ci occupiamo di gestione completa dei social network, dalla creazione dei contenuti alle campagne sponsorizzate."
  },
  {
    question: "Posso richiedere solo campagne pubblicitarie?",
    answer: "Certamente. Possiamo gestire esclusivamente attività di advertising su Google, Facebook, Instagram e LinkedIn."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="w-full px-6 md:px-12 lg:px-20 py-20 md:py-32 border-t border-foreground/10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 justify-center mb-4">
            <span className="w-2 h-2 bg-primary rounded-sm shrink-0" />
            <span className="text-xs font-medium tracking-widest uppercase text-foreground/50">FAQ</span>
          </div>

          <h2 className="text-foreground mt-4 text-3xl md:text-4xl lg:text-[50px] font-bold leading-none tracking-[-1px]">
            Domande Frequenti
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-2xl border border-foreground/8 bg-foreground/[0.03] px-5 overflow-hidden"
            >
              <motion.button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between py-5 text-left group"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <span className="flex items-center gap-4">
                  <span className="text-sm text-foreground/35 font-medium">0{index + 1}</span>
                  <span className="font-medium text-foreground tracking-tight group-hover:text-primary transition-colors">{faq.question}</span>
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-foreground/40" />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pl-10">
                      <p className="text-foreground/50">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
